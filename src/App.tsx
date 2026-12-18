/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CustomLabSection } from './components/CustomLabSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ShowroomsSection } from './components/ShowroomsSection';
import { CartItem, ProductTier, ShowroomProduct } from './types/showroom';

const BAG_STORAGE_KEY = 'kestrel_bag_v1';

export default function App() {
  const [bagItems, setBagItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(BAG_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [bagOpen, setBagOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<ShowroomProduct | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddProductToBag = (product: ShowroomProduct, tier?: ProductTier) => {
    const activeTier = tier || product.tiers[0];
    const lineId = `${product.id}__${activeTier.id}`;
    const unitPrice = product.basePrice + activeTier.priceDelta;

    setBagItems((prev) => {
      const existing = prev.find((i) => i.id === lineId);
      if (existing) {
        return prev.map((i) => (i.id === lineId ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          id: lineId,
          productId: product.id,
          name: product.name,
          variantLabel: activeTier.label,
          specsSummary: activeTier.summary,
          unitPrice,
          quantity: 1,
          image: product.image,
          visualType: product.visualType,
        },
      ];
    });
    setBagOpen(true);
  };

  const handleAddCustomBuild = (buildName: string, specsSummary: string, totalPrice: number) => {
    const lineId = `custom__${Date.now()}`;
    setBagItems((prev) => [
      ...prev,
      {
        id: lineId,
        productId: 'custom-austin-build',
        name: buildName,
        variantLabel: 'Austin Custom Lab Build',
        specsSummary,
        unitPrice: totalPrice,
        quantity: 1,
        image: '/src/assets/images/product_workstation_pro_1797596374050.jpg',
        visualType: 'photo',
      },
    ]);
    setBagOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setBagItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090A0D] text-[#F3F4F6]">
      <Header bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <CatalogSection
          onInspectProduct={(product) => setInspectedProduct(product)}
          onQuickAdd={(product) => handleAddProductToBag(product)}
        />
        <CustomLabSection onAddCustomBuild={handleAddCustomBuild} />
        <ShowroomsSection />
      </main>

      <Footer />

      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToBag={(product, tier) => handleAddProductToBag(product, tier)}
      />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
