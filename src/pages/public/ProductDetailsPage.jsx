import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/formatCurrency';
import { Badge } from '../../components/ui/Badge';
import { ProductCustomizationForm } from '../../components/menu/ProductCustomizationForm';
import { ProductCard } from '../../components/menu/ProductCard';

export function ProductDetailsPage() {
  const { slug } = useParams();
  const { menuItems } = useCafe();
  const { addItem, setIsDrawerOpen } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const product = menuItems.find((item) => item.slug === slug) || menuItems[0];

  const relatedItems = menuItems
    .filter((item) => item.id !== product.id && !item.soldOut)
    .slice(0, 3);

  const handleAdd = (selection, qty) => {
    addItem(product, selection, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 3000);
  };

  return (
    <div className="bg-surface">
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <Link
            to="/menu"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-secondary hover:text-primary mb-gutter-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Our Winter Menu</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left Framed Photo */}
            <div className="lg:col-span-6">
              <div className="bg-surface-container-low rounded-lg border-2 border-dashed border-outline p-gutter-md">
                <div className="overflow-hidden rounded-md">
                  <img
                    src={product.image}
                    alt={product.imageAlt || product.name}
                    className={`w-full aspect-square object-cover ${
                      product.soldOut ? 'grayscale-[25%]' : ''
                    }`}
                  />
                </div>
                <div className="pt-gutter-md flex items-center justify-between gap-gutter-sm px-1">
                  <span className="font-script text-script-md text-secondary">
                    Handcrafted fresh at No. 14 Pinewood Lane
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-secondary" />
                    ~{product.prepTimeMins || 5} mins
                  </span>
                </div>
              </div>
            </div>

            {/* Right Product Details & Relevant Customizations */}
            <div className="lg:col-span-6 bg-surface-container-low rounded-lg border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-xs">
                  <Badge variant={product.soldOut ? 'soldout' : product.badgeVariant || 'cranberry'}>
                    {product.soldOut ? 'Sold Out Today' : product.badge}
                  </Badge>
                  <Badge variant="blush">{product.dietaryLabel}</Badge>
                </div>
                <span className="font-display text-headline-md text-secondary tabular-nums">
                  {formatINR(product.price)}
                </span>
              </div>

              <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
                {product.name}
              </h1>

              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {product.longDesc || product.shortDesc}
              </p>

              {product.allergens && product.allergens.length > 0 && (
                <p className="font-body text-body-sm text-on-surface-variant bg-surface-container rounded-sm px-gutter-md py-gutter-xs border border-outline-variant">
                  <strong className="text-on-surface">Ingredients note:</strong> Contains{' '}
                  {product.allergens.join(', ')}.
                </p>
              )}

              <div className="pt-gutter-sm border-t border-dashed border-outline">
                <ProductCustomizationForm product={product} onAdd={handleAdd} />
              </div>

              {justAdded && (
                <div
                  role="status"
                  className="bg-tertiary/30 border border-tertiary rounded-md px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm"
                >
                  <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-tertiary">
                    <CheckCircle2 className="w-4 h-4" />
                    Added to your winter bag!
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsDrawerOpen(true)}
                    className="font-label text-label-md text-secondary underline hover:text-primary"
                  >
                    Open Bag
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pair With */}
      <section className="py-section bg-surface-container border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm mb-gutter-xl">
            <div>
              <span className="font-script text-script-lg text-secondary block">
                Lovely alongside your order
              </span>
              <h2 className="font-display text-headline-lg text-on-surface">
                Pair with Another Winter Treat
              </h2>
            </div>
            <Link
              to="/menu"
              className="font-label text-label-lg text-secondary hover:text-primary transition-colors"
            >
              View Full Menu →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {relatedItems.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
