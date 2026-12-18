import { ArrowUpRight, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SHOWROOM_PRODUCTS } from '../data/showroomData';
import { ProductCategory, ShowroomCity, ShowroomProduct } from '../types/showroom';
import {
  CompactCubeIcon,
  CurvedDisplayIcon,
  GpuModuleIcon,
  RackNodeIcon,
  TowerChassisIcon,
} from './ShowroomIcons';
import { ShowroomImage } from './ShowroomImage';

interface CatalogSectionProps {
  onInspectProduct: (product: ShowroomProduct) => void;
  onQuickAdd: (product: ShowroomProduct) => void;
}

const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Workstations',
  'Mobile & SFF',
  'Displays & GPUs',
];

const LOCATIONS: Array<'All' | ShowroomCity> = ['All', 'Austin', 'New York', 'Seattle'];

function ProductFormIcon({ product }: { product: ShowroomProduct }) {
  if (product.id.includes('rack') || product.visualType === 'schematic') {
    return <RackNodeIcon className="w-4 h-4 text-[#9BA3B0]" />;
  }
  if (product.id.includes('atelier')) {
    return <CompactCubeIcon className="w-4 h-4 text-[#9BA3B0]" />;
  }
  if (product.id.includes('reference')) {
    return <CurvedDisplayIcon className="w-4 h-4 text-[#9BA3B0]" />;
  }
  if (product.id.includes('gpu')) {
    return <GpuModuleIcon className="w-4 h-4 text-[#9BA3B0]" />;
  }
  return <TowerChassisIcon className="w-4 h-4 text-[#9BA3B0]" />;
}

export function CatalogSection({ onInspectProduct, onQuickAdd }: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [selectedCity, setSelectedCity] = useState<'All' | ShowroomCity>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SHOWROOM_PRODUCTS.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesCity = selectedCity === 'All' || item.floorLocations.includes(selectedCity);
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.tagline.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.tiers.some((t) => t.summary.toLowerCase().includes(query));
      return matchesCat && matchesCity && matchesQuery;
    });
  }, [selectedCategory, selectedCity, searchQuery]);

  return (
    <section id="systems" className="py-16 lg:py-20 bg-[#0D0F14]">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium text-[#9BA3B0] mb-2">
              Flagship Showroom Collection
            </p>
            <h2
              className="font-display font-bold tracking-[-0.02em] text-white text-2xl sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Floor-ready workstations and studio hardware.
            </h2>
          </div>

          <p className="text-sm text-[#9BA3B0] max-w-[38ch]">
            Select any unit to switch compute tiers, inspect local showroom floor stock, or add directly to your bag.
          </p>
        </div>

        {/* Interactive Filter & Search Toolbar */}
        <div className="bg-[#111318] border border-[#232732] rounded-xl p-3 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Category Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Hardware Categories"
            className="flex items-center gap-1 bg-[#090A0D] p-1 rounded-lg border border-[#1E222B] overflow-x-auto"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1D222D] text-white border border-[#2F3646]'
                      : 'text-[#9BA3B0] hover:text-white border border-transparent'
                  }`}
                >
                  {category === 'All' ? 'All Hardware' : category}
                </button>
              );
            })}
          </div>

          {/* Search & Showroom Floor Filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-60">
              <Search
                className="w-4 h-4 text-[#7D8596] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search GPU, CPU, model..."
                aria-label="Search showroom hardware"
                className="w-full h-10 pl-9 pr-3 text-sm bg-[#090A0D] border border-[#232732] rounded-lg text-white placeholder:text-[#6E7687] focus:outline-none focus:border-[#3B82F6] transition-colors"
              />
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal
                className="w-4 h-4 text-[#7D8596] absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value as 'All' | ShowroomCity)}
                aria-label="Filter by US showroom location"
                className="h-10 pl-9 pr-8 text-sm font-medium bg-[#090A0D] border border-[#232732] rounded-lg text-white focus:outline-none focus:border-[#3B82F6] cursor-pointer appearance-none"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc === 'All' ? 'All US Showrooms' : `${loc} Floor Stock`}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 3-Column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#111318] border border-[#232732] rounded-xl p-12 text-center">
            <p className="text-base font-medium text-white mb-2">
              No hardware matches your current filter.
            </p>
            <p className="text-sm text-[#9BA3B0] mb-5">
              Reset the category or showroom location filter to view all floor systems.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedCity('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => {
              const baseTier = product.tiers[0];
              return (
                <article
                  key={product.id}
                  className="group bg-[#111318] border border-[#232732] rounded-xl overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 hover:border-[#3A4152]"
                >
                  {/* Gallery Plinth Image (4:3 uniform aspect) */}
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="relative aspect-[4/3] w-full bg-[#161922] overflow-hidden text-left cursor-pointer border-b border-[#20242E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3B82F6]"
                    aria-label={`Inspect ${product.name}`}
                  >
                    <ShowroomImage
                      src={product.image}
                      alt={product.name}
                      visualType={product.visualType}
                      sku={product.sku}
                      className="transition-transform duration-300 group-hover:scale-[1.02] brightness-[0.96]"
                    />
                  </button>

                  {/* Uniform Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#9BA3B0] mb-2.5">
                        <div className="flex items-center gap-2 min-w-0">
                          <span>{product.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{product.availabilityTag}</span>
                        </div>
                        <ProductFormIcon product={product} />
                      </div>

                      <h3 className="font-display text-lg font-semibold text-white tracking-[-0.01em] mb-1.5">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="text-left hover:text-[#60A5FA] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="text-sm text-[#A8B0BD] leading-relaxed line-clamp-2 mb-3">
                        {product.tagline}
                      </p>

                      <p className="text-xs font-mono text-[#8C94A3] truncate">
                        {baseTier.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#20242E] flex items-center justify-between gap-3">
                      <div>
                        <div className="text-[11px] text-[#8C94A3]">Starting at</div>
                        <div className="font-mono text-base font-semibold text-white tabular-nums">
                          ${product.basePrice.toLocaleString('en-US')}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#E5E7EB] bg-[#181C24] hover:bg-[#232834] border border-[#2A303E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Configure</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onQuickAdd(product)}
                          className="px-3.5 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Add to Bag
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
