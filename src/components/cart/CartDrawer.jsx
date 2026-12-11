import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, Trash2, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/formatCurrency';
import { RibbonBoxIllustration } from '../illustrations/StitchIllustrations';

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    packaging,
    tax,
    total,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQuantity,
    removeItem,
  } = useCart();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 bg-on-surface/40"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 w-full max-w-md bg-surface h-full flex flex-col border-l border-outline-variant shadow-lg"
          >
            <div className="px-gutter-lg py-gutter-md bg-surface-container border-b border-outline-variant flex items-center justify-between">
              <div>
                <span className="font-script text-script-md text-secondary block leading-none">
                  Wrapped in strawberry-pink twine
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Your Winter Bag ({itemCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close bag drawer"
                className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant text-on-surface hover:border-secondary flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-md">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-gutter-md py-section">
                  <RibbonBoxIllustration className="w-24 h-20 text-secondary" />
                  <div>
                    <span className="font-script text-script-md text-secondary block">
                      Nothing wrapped up yet!
                    </span>
                    <p className="font-title text-title-lg text-on-surface">Your winter bag is empty</p>
                    <p className="font-body text-body-sm text-on-surface-variant mt-1">
                      Add warm gingerbread lattes or flaky croissants from our menu.
                    </p>
                  </div>
                  <Link
                    to="/menu"
                    onClick={() => setIsDrawerOpen(false)}
                    className="px-gutter-lg py-gutter-xs rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-md transition-colors"
                  >
                    Explore Our Menu
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-dashed divide-outline">
                  {items.map((item) => (
                    <li key={item.cartItemId} className="py-gutter-md flex items-start gap-gutter-sm">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-sm border border-outline-variant shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-title text-title-md text-on-surface leading-snug">
                            {item.name}
                          </h3>
                          <span className="font-title text-title-md text-on-surface tabular-nums shrink-0">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                        {item.customizationText && (
                          <p className="font-body text-body-sm text-on-surface-variant mt-0.5 line-clamp-2">
                            {item.customizationText}
                          </p>
                        )}
                        <div className="flex items-center justify-between mt-2">
                          <div className="inline-flex items-center gap-1 rounded-full bg-surface-container-low border border-outline-variant px-1.5 py-0.5">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                              className="w-6 h-6 rounded-full hover:bg-surface-container text-on-surface flex items-center justify-center"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-label text-label-md px-1.5 tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                              className="w-6 h-6 rounded-full hover:bg-surface-container text-on-surface flex items-center justify-center"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.cartItemId)}
                            className="inline-flex items-center gap-1 font-label text-label-sm text-secondary hover:text-primary"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-gutter-lg bg-surface-container border-t border-outline-variant flex flex-col gap-gutter-md">
                <dl className="flex flex-col gap-1 text-body-sm">
                  <div className="flex justify-between text-on-surface-variant">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums font-semibold text-on-surface">{formatINR(subtotal)}</dd>
                  </div>
                  {packaging > 0 && (
                    <div className="flex justify-between text-on-surface-variant">
                      <dt>Festive Packaging</dt>
                      <dd className="tabular-nums font-semibold text-on-surface">{formatINR(packaging)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-on-surface-variant">
                    <dt>GST (5%)</dt>
                    <dd className="tabular-nums font-semibold text-on-surface">{formatINR(tax)}</dd>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-dashed border-outline font-headline text-headline-sm text-on-surface">
                    <dt>Total</dt>
                    <dd className="text-secondary tabular-nums">{formatINR(total)}</dd>
                  </div>
                </dl>

                <div className="grid grid-cols-2 gap-gutter-sm">
                  <Link
                    to="/cart"
                    onClick={() => setIsDrawerOpen(false)}
                    className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-full bg-surface-container-low border border-secondary text-on-surface hover:bg-surface-container-high font-label text-label-md transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setIsDrawerOpen(false)}
                    className="inline-flex items-center justify-center gap-1 px-gutter-md py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-md transition-colors"
                  >
                    <span>Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
