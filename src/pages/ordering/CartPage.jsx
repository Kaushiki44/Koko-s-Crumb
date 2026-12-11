import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Minus, Plus, Store, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/formatCurrency';
import { Badge } from '../../components/ui/Badge';
import { RibbonBoxIllustration } from '../../components/illustrations/StitchIllustrations';

export function CartPage() {
  const navigate = useNavigate();
  const {
    items,
    giftNote,
    setGiftNote,
    subtotal,
    packaging,
    tax,
    total,
    updateQuantity,
    removeItem,
    restoreSampleCart,
  } = useCart();

  const [previewEmpty, setPreviewEmpty] = useState(false);
  const showEmpty = previewEmpty || items.length === 0;

  return (
    <div className="py-section bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        {/* Page Header & State Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-dashed border-outline pb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <Link
              to="/menu"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-secondary hover:text-primary transition-colors w-fit"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Continue browsing menu</span>
            </Link>
            <span className="font-script text-script-lg text-secondary pt-1">
              Wrapped in strawberry-pink tissue &amp; twine
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
              Your Winter Bag
            </h1>
          </div>

          <div className="flex items-center gap-gutter-xs">
            <button
              type="button"
              onClick={() => setPreviewEmpty((prev) => !prev)}
              className="px-gutter-md py-gutter-xs rounded-full bg-surface-container-low border border-outline-variant text-on-surface hover:border-secondary font-label text-label-md transition-colors"
            >
              {showEmpty ? 'View Populated Bag' : 'Preview Empty Bag'}
            </button>
          </div>
        </div>

        {/* POPULATED CART LAYOUT */}
        {!showEmpty ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left: Cart Items List */}
            <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
              <div className="bg-surface-container-low rounded-lg border border-outline-variant divide-y divide-dashed divide-outline">
                {items.map((item) => (
                  <article
                    key={item.cartItemId}
                    className="p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                  >
                    <div className="flex items-start gap-gutter-md">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-md border border-outline-variant shrink-0"
                      />
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-gutter-xs">
                          <Link
                            to={`/product/${item.slug}`}
                            className="font-title text-title-lg text-on-surface hover:text-secondary transition-colors"
                          >
                            {item.name}
                          </Link>
                          <Badge variant={item.badgeVariant || 'blush'}>{item.badge}</Badge>
                        </div>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {item.customizationText}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.cartItemId)}
                          className="inline-flex items-center gap-1 font-label text-label-sm text-secondary hover:text-primary w-fit pt-1 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-gutter-sm shrink-0">
                      <span className="font-title text-title-lg text-on-surface tabular-nums">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                      <div className="inline-flex items-center gap-gutter-xs rounded-full bg-surface border border-outline-variant px-gutter-xs py-1">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="w-7 h-7 rounded-full hover:bg-surface-container text-on-surface flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <span className="font-label text-label-lg text-on-surface px-gutter-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="w-7 h-7 rounded-full hover:bg-surface-container text-on-surface flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Handwritten Gift Note Box */}
              <div className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <label htmlFor="gift-note" className="font-script text-script-md text-secondary">
                  Add a handwritten Christmas note for your bag (optional)
                </label>
                <textarea
                  id="gift-note"
                  rows={2}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Wishing you a warm and cosy December evening..."
                  className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface placeholder:text-on-surface-variant font-body text-body-sm focus:border-secondary focus:ring-1 focus:ring-secondary"
                />
              </div>
            </div>

            {/* Right: Order Summary Card */}
            <aside className="lg:col-span-4 bg-surface-container rounded-lg border border-outline-variant p-gutter-xl flex flex-col gap-gutter-lg">
              <div>
                <span className="font-script text-script-md text-secondary block">
                  Freshly packed for pickup
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">Order Summary</h2>
              </div>

              <dl className="divide-y divide-dashed divide-outline">
                <div className="py-gutter-sm flex items-baseline justify-between gap-gutter-md">
                  <dt className="font-body text-body-md text-on-surface-variant">Items Subtotal</dt>
                  <dd className="font-title text-title-md text-on-surface tabular-nums">
                    {formatINR(subtotal)}
                  </dd>
                </div>
                <div className="py-gutter-sm flex items-baseline justify-between gap-gutter-md">
                  <dt className="font-body text-body-md text-on-surface-variant">
                    Festive Packaging &amp; Ribbon
                  </dt>
                  <dd className="font-title text-title-md text-on-surface tabular-nums">
                    {formatINR(packaging)}
                  </dd>
                </div>
                <div className="py-gutter-sm flex items-baseline justify-between gap-gutter-md">
                  <dt className="font-body text-body-md text-on-surface-variant">
                    Taxes &amp; GST (5%)
                  </dt>
                  <dd className="font-title text-title-md text-on-surface tabular-nums">
                    {formatINR(tax)}
                  </dd>
                </div>
                <div className="pt-gutter-md flex items-baseline justify-between gap-gutter-md">
                  <dt className="font-headline text-headline-sm text-on-surface">Total</dt>
                  <dd className="font-headline text-headline-md text-secondary tabular-nums">
                    {formatINR(total)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-state-change"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="bg-surface-container-low rounded-md border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
                <Store className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-body text-body-sm text-on-surface-variant">
                  Pickup at <strong className="text-on-surface">14 Pinewood Lane</strong> in ~15 mins, or choose local delivery at checkout.
                </p>
              </div>
            </aside>
          </div>
        ) : (
          /* ILLUSTRATED EMPTY STATE */
          <div className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-xl max-w-xl mx-auto text-center flex flex-col items-center gap-gutter-md">
            <RibbonBoxIllustration />

            <span className="font-script text-script-lg text-secondary">
              Nothing wrapped up yet!
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Your winter bag is empty
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-md">
              Fill your bag with warm gingerbread lattes, flaky raspberry croissants, or a ribbon-tied Christmas pastry hamper.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-xs">
              <Link
                to="/menu"
                className="px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors"
              >
                Explore Our Winter Menu
              </Link>
              <button
                type="button"
                onClick={() => {
                  restoreSampleCart();
                  setPreviewEmpty(false);
                }}
                className="px-gutter-lg py-gutter-sm rounded-full bg-surface border border-outline-variant text-on-surface hover:border-secondary font-label text-label-md transition-colors"
              >
                Restore Sample Treats
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
