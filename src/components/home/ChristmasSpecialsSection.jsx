import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GingerbreadSvg } from '../illustrations/StitchIllustrations';
import { useCafe } from '../../context/CafeContext';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/formatCurrency';

export function ChristmasSpecialsSection() {
  const { menuItems } = useCafe();
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState(null);

  const specials = menuItems.filter((item) => item.isHomeSpecial).slice(0, 4);

  const handleQuickAdd = (item) => {
    if (item.soldOut) return;
    addItem(item);
    setAddedId(item.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === item.id ? null : prev));
    }, 1100);
  };

  return (
    <section id="specials" className="py-section bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <div className="inline-flex items-center gap-gutter-xs">
              <GingerbreadSvg className="w-5 h-5 text-primary shrink-0" />
              <span className="font-label text-label-md uppercase tracking-widest text-secondary">
                Holiday Bakehouse
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
              Christmas Specials
            </h2>
          </div>
          <p className="font-script text-script-lg text-secondary">
            Handcrafted in cosy winter batches
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {specials.map((item) => {
            const badgeClass =
              item.badgeVariant === 'sage'
                ? 'bg-tertiary text-on-tertiary'
                : 'bg-secondary text-on-secondary';

            return (
              <article
                key={item.id}
                className={`${item.cardSurface} rounded-md border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md hover:border-secondary transition-colors duration-state-change`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full ${badgeClass}`}>
                      <span className="font-label text-label-sm uppercase">
                        {item.homeBadge || item.badge}
                      </span>
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      {item.homeDietary || item.dietaryLabel}
                    </span>
                  </div>

                  <Link to={`/product/${item.slug}`} className="overflow-hidden rounded-sm block">
                    <img
                      src={item.image}
                      alt={item.imageAlt || item.name}
                      className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-image-hover ease-image-hover"
                    />
                  </Link>

                  <div className="flex flex-col gap-gutter-xs">
                    <Link to={`/product/${item.slug}`} className="hover:text-secondary transition-colors">
                      <h3 className="font-title text-title-lg text-on-surface">{item.name}</h3>
                    </Link>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                      {item.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-lg text-on-surface tabular-nums">
                    {formatINR(item.price)}
                  </span>
                  <button
                    type="button"
                    disabled={item.soldOut}
                    onClick={() => handleQuickAdd(item)}
                    className={`inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full font-label text-label-md transition-colors duration-state-change ${
                      item.soldOut
                        ? 'bg-surface-container-high text-on-surface border border-outline-variant cursor-not-allowed'
                        : 'bg-primary text-on-primary hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary'
                    }`}
                  >
                    <span>
                      {item.soldOut ? 'Sold Out' : addedId === item.id ? 'Added' : 'Add to Bag'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
