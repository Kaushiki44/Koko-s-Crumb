import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TORN_SHEET_CROISSANTS } from '../../data/menuData';
import { useCafe } from '../../context/CafeContext';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/formatCurrency';
import {
  CroissantSketchSvg,
  TornPaperBottomEdge,
  TornPaperTopEdge,
} from '../illustrations/StitchIllustrations';
import { Badge } from '../ui/Badge';

export function TornPaperSheet({
  eyebrow = 'Fresh from the morning pastry table',
  title = 'Our Winter Menu',
  subtitle = 'Laminated croissants, spiced holiday lattes, and festive gift hampers crafted daily in our little pink-and-cream bakehouse.',
}) {
  const { menuItems } = useCafe();
  const { addItem } = useCart();
  const [addedSlug, setAddedSlug] = useState(null);

  const handleAdd = (row) => {
    const product = menuItems.find((item) => item.slug === row.slug) || {
      id: `sheet-${row.slug}`,
      slug: row.slug,
      name: row.name,
      price: row.price,
      image: row.image,
      badge: row.badge,
      customizationProfile: 'pastry',
      dietaryLabel: 'Eggless',
    };
    if (product.soldOut) return;
    addItem(product);
    setAddedSlug(row.slug);
    setTimeout(() => {
      setAddedSlug((prev) => (prev === row.slug ? null : prev));
    }, 1100);
  };

  return (
    <section className="relative bg-surface-container py-section border-b border-outline-variant overflow-hidden">
      <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg">
        {/* Section Intro */}
        <div className="text-center max-w-2xl mx-auto mb-gutter-xl flex flex-col items-center gap-gutter-xs">
          <span className="font-script text-script-md md:text-script-lg text-secondary">{eyebrow}</span>
          <h1 className="font-display text-display-md-mobile md:text-display-lg text-on-surface text-balance">
            {title}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">{subtitle}</p>
        </div>

        {/* Torn-Paper Menu Sheet Card */}
        <div className="relative mx-auto max-w-4xl">
          {/* Peeking Top Croissant Decoration */}
          <div className="flex justify-center -mb-4 md:-mb-6 relative z-0 pointer-events-none" aria-hidden="true">
            <img
              src="/images/menu_raspberry_croissant.jpg"
              alt=""
              className="w-36 h-20 md:w-44 md:h-28 object-cover rounded-t-full border-4 border-surface-container-low"
            />
          </div>

          <TornPaperTopEdge />

          {/* Sheet Body */}
          <div className="relative z-10 bg-surface-container-low px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl">
            <div className="flex flex-col items-center gap-gutter-xs pb-gutter-md md:pb-gutter-lg border-b border-dashed border-outline">
              <CroissantSketchSvg className="w-10 h-8 md:w-12 md:h-9 text-on-surface" />
              <span className="font-display italic text-title-lg md:text-headline-sm text-on-surface">
                Signature Croissant Sheet
              </span>
            </div>

            <div className="divide-y divide-dashed divide-outline">
              {TORN_SHEET_CROISSANTS.map((row) => {
                const liveProduct = menuItems.find((item) => item.slug === row.slug);
                const isSoldOut = liveProduct?.soldOut;

                return (
                  <div
                    key={row.num}
                    className="py-gutter-md md:py-gutter-lg grid grid-cols-12 gap-gutter-sm md:gap-gutter-md items-center"
                  >
                    <div className="col-span-2">
                      <span className="font-display text-headline-sm md:text-display-md text-on-surface-variant tabular-nums">
                        {row.num}
                      </span>
                    </div>

                    <div className="col-span-7 sm:col-span-6 flex flex-col gap-gutter-xs">
                      <div className="flex flex-wrap items-center gap-gutter-sm">
                        <Link
                          to={`/product/${row.slug}`}
                          className="font-title text-title-md md:text-title-lg text-on-surface hover:text-secondary transition-colors"
                        >
                          {row.name}
                        </Link>
                        <Badge variant={row.badgeTone}>{row.badge}</Badge>
                      </div>
                      <p className="hidden sm:block font-body text-body-sm text-on-surface-variant text-pretty">
                        {row.description}
                      </p>
                      <div className="flex items-center gap-gutter-md pt-gutter-xs">
                        <span className="font-title text-title-md md:text-title-lg text-secondary tabular-nums">
                          {formatINR(liveProduct?.price ?? row.price)}
                        </span>
                        <button
                          type="button"
                          disabled={isSoldOut}
                          onClick={() => handleAdd(row)}
                          className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm md:text-label-md transition-colors duration-state-change ${
                            isSoldOut
                              ? 'bg-surface-container-high text-on-surface border border-outline-variant cursor-not-allowed'
                              : 'bg-primary text-on-primary hover:bg-secondary'
                          }`}
                        >
                          <span>
                            {isSoldOut ? 'Sold Out' : addedSlug === row.slug ? 'Added' : 'Add to Bag'}
                          </span>
                        </button>
                      </div>
                    </div>

                    <div className="col-span-3 sm:col-span-4 flex justify-end">
                      <Link to={`/product/${row.slug}`} className="block">
                        <img
                          src={row.image}
                          alt={row.imageAlt}
                          className="w-20 h-16 sm:w-36 sm:h-28 object-cover rounded-sm sm:rounded-md border border-outline-variant"
                        />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <TornPaperBottomEdge />
        </div>
      </div>
    </section>
  );
}
