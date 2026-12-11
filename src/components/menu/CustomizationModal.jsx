import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { ProductCustomizationForm } from './ProductCustomizationForm';
import { useCart } from '../../context/CartContext';

export function CustomizationModal({ product, onClose }) {
  const { addItem } = useCart();

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Customize ${product.name}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-on-surface/45"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto bg-surface-container-low rounded-lg border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-lg"
          >
            <div className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-dashed border-outline mb-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded-sm border border-outline-variant shrink-0"
                />
                <div>
                  <span className="font-script text-script-md text-secondary block leading-none">
                    Made fresh to your liking
                  </span>
                  <h2 className="font-headline text-headline-sm text-on-surface mt-1">
                    {product.name}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close customization modal"
                className="w-9 h-9 rounded-full bg-surface border border-outline-variant text-on-surface hover:border-secondary flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ProductCustomizationForm
              product={product}
              onAdd={(selection, qty) => {
                addItem(product, selection, qty);
                onClose();
              }}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
