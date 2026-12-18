import { Check, MapPin, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProductTier, ShowroomProduct } from '../types/showroom';
import { PrecisionShieldIcon } from './ShowroomIcons';
import { ShowroomImage } from './ShowroomImage';

interface ProductDetailModalProps {
  product: ShowroomProduct | null;
  onClose: () => void;
  onAddToBag: (product: ShowroomProduct, tier: ProductTier) => void;
}

export function ProductDetailModal({ product, onClose, onAddToBag }: ProductDetailModalProps) {
  const [selectedTierId, setSelectedTierId] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedTierId(product.tiers[0].id);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeTier = product.tiers.find((t) => t.id === selectedTierId) || product.tiers[0];
  const finalPrice = product.basePrice + activeTier.priceDelta;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[980px] max-h-[90vh] overflow-y-auto bg-[#111318] border border-[#252A36] rounded-xl shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#181C24] border border-[#2A303E] text-white hover:bg-[#232834] transition-colors cursor-pointer"
          aria-label="Close hardware details"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Hardware Plinth View */}
        <div className="lg:col-span-6 bg-[#0B0D11] flex flex-col justify-between p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-[#20242E]">
          <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#161922] border border-[#252A36]">
            <ShowroomImage
              src={product.image}
              alt={product.name}
              visualType={product.visualType}
              sku={product.sku}
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-[#20242E] text-xs">
            <div>
              <div className="text-[#8C94A3]">Dimensions</div>
              <div className="font-mono text-white mt-0.5 tabular-nums">{product.dimensions}</div>
            </div>
            <div>
              <div className="text-[#8C94A3]">Chassis Weight</div>
              <div className="font-mono text-white mt-0.5 tabular-nums">{product.weight}</div>
            </div>
            <div>
              <div className="text-[#8C94A3]">Part Number</div>
              <div className="font-mono text-white mt-0.5">{product.sku}</div>
            </div>
            <div>
              <div className="text-[#8C94A3]">Coverage</div>
              <div className="text-white font-medium mt-0.5">{product.warranty}</div>
            </div>
          </div>
        </div>

        {/* Right: Contiguous Purchase & Configuration Module */}
        <div className="lg:col-span-6 p-6 lg:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#9BA3B0] mb-2">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.availabilityTag}</span>
            </div>

            <h2 id="pdp-title" className="font-display text-2xl font-bold text-white tracking-[-0.02em] mb-2 pr-10">
              {product.name}
            </h2>

            <p className="text-sm text-[#A8B0BD] leading-relaxed mb-6">
              {product.tagline}
            </p>

            {/* Configuration Tier Selector */}
            <div className="mb-6">
              <div className="text-xs font-medium text-white mb-2.5">
                Select Hardware Tier
              </div>
              <div className="space-y-2">
                {product.tiers.map((tier) => {
                  const selected = tier.id === activeTier.id;
                  const tierPrice = product.basePrice + tier.priceDelta;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                        selected
                          ? 'border-[#3B82F6] bg-[#161E2E]'
                          : 'border-[#232732] bg-[#0D0F14] hover:border-[#383F50]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white flex items-center gap-2">
                          <span>{tier.label}</span>
                        </div>
                        <div className="text-xs font-mono text-[#9BA3B0] truncate mt-0.5">
                          {tier.summary}
                        </div>
                      </div>
                      <div className="font-mono text-sm font-semibold text-white tabular-nums shrink-0">
                        ${tierPrice.toLocaleString('en-US')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Tier Spec Breakdown */}
            <div className="border border-[#232732] bg-[#0D0F14] rounded-lg divide-y divide-[#20242E] text-xs mb-6">
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-4">
                <span className="text-[#8C94A3]">Compute / Panel</span>
                <span className="font-mono text-white text-right">{activeTier.cpu}</span>
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-4">
                <span className="text-[#8C94A3]">Memory / Gamut</span>
                <span className="font-mono text-white text-right">{activeTier.memory}</span>
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-4">
                <span className="text-[#8C94A3]">Storage / I/O</span>
                <span className="font-mono text-white text-right">{activeTier.storage}</span>
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-4">
                <span className="text-[#8C94A3]">Graphics / Calibration</span>
                <span className="font-mono text-white text-right">{activeTier.gpu}</span>
              </div>
            </div>

            {/* US Floor Availability */}
            <div className="flex items-start gap-2.5 text-xs text-[#A8B0BD] mb-6">
              <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="font-medium text-white">Showroom Floor Units: </span>
                <span>{product.floorLocations.join(', ')}</span>
              </div>
            </div>
          </div>

          {/* Purchase Action Footer */}
          <div className="pt-5 border-t border-[#20242E] flex items-center justify-between gap-4">
            <div>
              <div className="text-xs text-[#8C94A3]">Configured Total</div>
              <div className="font-mono text-2xl font-semibold text-white tabular-nums">
                ${finalPrice.toLocaleString('en-US')}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToBag(product, activeTier);
                onClose();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Add to Bag</span>
            </button>
          </div>

          <div className="mt-3 flex items-center gap-2 text-[11px] text-[#9BA3B0]">
            <PrecisionShieldIcon className="w-3.5 h-3.5 text-[#9BA3B0]" />
            <span>Free insured US courier or 2-hour showroom pickup.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
