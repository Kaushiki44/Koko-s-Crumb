import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/formatCurrency';
import { Badge } from '../ui/Badge';

export function ProductCard({ item, onCustomize }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleQuickAdd = () => {
    if (item.soldOut) return;
    addItem(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  };

  const badgeText = item.soldOut ? 'Sold Out Today' : item.badge;
  const badgeTone = item.soldOut ? 'soldout' : item.badgeVariant || 'cranberry';

  return (
    <>
      {/* Desktop / Tablet Editorial Card (sm+) */}
      <article
        className={`hidden sm:flex ${
          item.cardSurface || 'bg-surface-container-low'
        } rounded-md border border-outline-variant p-gutter-md flex-col justify-between gap-gutter-md hover:border-secondary transition-colors duration-state-change`}
      >
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-xs">
            <Badge variant={badgeTone}>{badgeText}</Badge>
            <span className="font-label text-label-sm text-on-surface-variant">
              {item.dietaryLabel}
            </span>
          </div>

          <Link to={`/product/${item.slug}`} className="overflow-hidden rounded-sm block">
            <img
              src={item.image}
              alt={item.imageAlt || item.name}
              className={`w-full h-56 object-cover transition-transform duration-image-hover ease-image-hover ${
                item.soldOut ? 'grayscale-[25%]' : 'hover:scale-105'
              }`}
            />
          </Link>

          <Link to={`/product/${item.slug}`} className="hover:text-secondary transition-colors">
            <h3 className="font-title text-title-lg text-on-surface">{item.name}</h3>
          </Link>
          <p className="font-body text-body-sm text-on-surface-variant text-pretty">
            {item.shortDesc}
          </p>
        </div>

        <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-xs">
          <span
            className={`font-title text-title-lg tabular-nums ${
              item.soldOut ? 'text-on-surface-variant' : 'text-on-surface'
            }`}
          >
            {formatINR(item.price)}
          </span>

          <div className="flex items-center gap-gutter-xs">
            {!item.soldOut && onCustomize && (
              <button
                type="button"
                onClick={() => onCustomize(item)}
                aria-label={`Customize ${item.name}`}
                title="Customize"
                className="w-8 h-8 rounded-full bg-surface-container-low border border-outline-variant text-on-surface hover:border-secondary flex items-center justify-center transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-secondary" />
              </button>
            )}

            {item.soldOut ? (
              <button
                type="button"
                disabled
                className="px-gutter-md py-gutter-xs rounded-full bg-surface-container-high text-on-surface border border-outline-variant font-label text-label-md cursor-not-allowed"
              >
                Sold Out
              </button>
            ) : (
              <button
                type="button"
                onClick={handleQuickAdd}
                className="px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-md transition-colors"
              >
                <span>{added ? 'Added' : 'Add to Bag'}</span>
              </button>
            )}
          </div>
        </div>
      </article>

      {/* Mobile Compact Horizontal Card (<sm) matching Stitch Menu (Mobile) */}
      <article
        className={`flex sm:hidden ${
          item.cardSurface || 'bg-surface-container-low'
        } rounded-md border border-outline-variant p-gutter-sm items-center gap-gutter-sm`}
      >
        <Link to={`/product/${item.slug}`} className="shrink-0">
          <img
            src={item.image}
            alt={item.imageAlt || item.name}
            className={`w-24 h-24 object-cover rounded-sm ${item.soldOut ? 'grayscale-[25%]' : ''}`}
          />
        </Link>
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <span className="font-label text-label-sm text-secondary uppercase truncate">
            {badgeText} · {item.dietaryLabel}
          </span>
          <Link to={`/product/${item.slug}`}>
            <h3 className="font-title text-title-md text-on-surface truncate">{item.name}</h3>
          </Link>
          <p className="font-body text-body-sm text-on-surface-variant line-clamp-1">
            {item.shortDesc}
          </p>
          <div className="flex items-center justify-between pt-1 gap-gutter-xs">
            <span className="font-title text-title-md text-on-surface tabular-nums">
              {formatINR(item.price)}
            </span>
            <div className="flex items-center gap-1.5">
              {!item.soldOut && onCustomize && (
                <button
                  type="button"
                  onClick={() => onCustomize(item)}
                  aria-label={`Customize ${item.name}`}
                  className="w-7 h-7 rounded-full bg-surface-container-low border border-outline-variant text-secondary flex items-center justify-center"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </button>
              )}
              {item.soldOut ? (
                <button
                  type="button"
                  disabled
                  className="px-gutter-sm py-1 rounded-full bg-surface-container-high text-on-surface border border-outline-variant font-label text-label-sm cursor-not-allowed"
                >
                  Sold Out
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="px-gutter-md py-1 rounded-full bg-primary text-on-primary font-label text-label-sm"
                >
                  <span>{added ? 'Added' : 'Add'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
