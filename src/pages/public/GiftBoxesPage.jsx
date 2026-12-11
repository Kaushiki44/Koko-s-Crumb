import React, { useState } from 'react';
import { useCafe } from '../../context/CafeContext';
import { RibbonBoxIllustration, WavyIcingDivider } from '../../components/illustrations/StitchIllustrations';
import { ProductCard } from '../../components/menu/ProductCard';
import { CustomizationModal } from '../../components/menu/CustomizationModal';

export function GiftBoxesPage() {
  const { menuItems } = useCafe();
  const [customizingProduct, setCustomizingProduct] = useState(null);

  const giftItems = menuItems.filter(
    (item) =>
      (item.categories || []).includes('gift-boxes') ||
      item.customizationProfile === 'bakery-box'
  );

  return (
    <div>
      <section className="relative bg-surface-container pt-section pb-section-lg overflow-hidden">
        <div className="max-w-4xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
          <RibbonBoxIllustration className="w-24 h-20 text-secondary" />
          <span className="font-script text-script-lg text-secondary">
            Tied in cranberry satin &amp; strawberry-pink tissue
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Christmas Gift Boxes &amp; Hampers
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            Send warm spiced cookies, flaky croissants, and handwritten winter notes across town—packed fresh each morning at 14 Pinewood Lane.
          </p>
        </div>
        <div className="absolute bottom-0 inset-x-0">
          <WavyIcingDivider />
        </div>
      </section>

      <section className="py-section bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {giftItems.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onCustomize={(prod) => setCustomizingProduct(prod)}
              />
            ))}
          </div>
        </div>
      </section>

      <CustomizationModal
        product={customizingProduct}
        onClose={() => setCustomizingProduct(null)}
      />
    </div>
  );
}
