import React, { useMemo, useState } from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import {
  CUSTOMIZATION_PROFILES,
  calculateCustomizedUnitPrice,
  getDefaultCustomization,
} from '../../utils/customizationUtils';
import { formatINR } from '../../utils/formatCurrency';

function OptionPills({ label, options, selectedValue, onSelect }) {
  if (!options || options.length === 0) return null;
  return (
    <div className="flex flex-col gap-gutter-xs">
      <span className="font-label text-label-md text-on-surface">{label}</span>
      <div className="flex flex-wrap gap-gutter-xs">
        {options.map((opt) => {
          const active = selectedValue === opt.label;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.label)}
              className={`px-gutter-md py-gutter-xs rounded-full border font-label text-label-sm transition-colors ${
                active
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface border-outline-variant text-on-surface hover:border-secondary'
              }`}
            >
              {opt.label}
              {opt.priceDelta > 0 && (
                <span className="ml-1 opacity-85 tabular-nums">(+{formatINR(opt.priceDelta)})</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ProductCustomizationForm({ product, onAdd }) {
  const profileKey = product.customizationProfile || 'pastry';
  const profile = CUSTOMIZATION_PROFILES[profileKey] || CUSTOMIZATION_PROFILES.pastry;

  const [selection, setSelection] = useState(() => getDefaultCustomization(profileKey));
  const [quantity, setQuantity] = useState(1);

  const unitPrice = useMemo(
    () => calculateCustomizedUnitPrice(product.price, profileKey, selection),
    [product.price, profileKey, selection]
  );

  const toggleTopping = (label) => {
    setSelection((prev) => {
      const current = prev.toppings || [];
      const exists = current.includes(label);
      return {
        ...prev,
        toppings: exists ? current.filter((t) => t !== label) : [...current, label],
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (product.soldOut) return;
    onAdd(selection, quantity);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
      <OptionPills
        label="Size & Temperature"
        options={profile.sizes}
        selectedValue={selection.size}
        onSelect={(val) => setSelection((s) => ({ ...s, size: val }))}
      />

      <OptionPills
        label="Milk / Base Preference"
        options={profile.milks}
        selectedValue={selection.milk}
        onSelect={(val) => setSelection((s) => ({ ...s, milk: val }))}
      />

      <OptionPills
        label="Sweetness"
        options={profile.sugars}
        selectedValue={selection.sugar}
        onSelect={(val) => setSelection((s) => ({ ...s, sugar: val }))}
      />

      <OptionPills
        label="Espresso Shots"
        options={profile.extraShots}
        selectedValue={selection.extraShot}
        onSelect={(val) => setSelection((s) => ({ ...s, extraShot: val }))}
      />

      <OptionPills
        label="Serving Style"
        options={profile.serving}
        selectedValue={selection.serving}
        onSelect={(val) => setSelection((s) => ({ ...s, serving: val }))}
      />

      <OptionPills
        label="Gift Box Ribbon"
        options={profile.ribbons}
        selectedValue={selection.ribbon}
        onSelect={(val) => setSelection((s) => ({ ...s, ribbon: val }))}
      />

      {profile.toppings && profile.toppings.length > 0 && (
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">
            {profileKey === 'bakery-box' ? 'Festive Extras' : 'Toppings & Add-ons'}
          </span>
          <div className="flex flex-wrap gap-gutter-xs">
            {profile.toppings.map((top) => {
              const active = (selection.toppings || []).includes(top.label);
              return (
                <button
                  key={top.id}
                  type="button"
                  onClick={() => toggleTopping(top.label)}
                  className={`px-gutter-md py-gutter-xs rounded-full border font-label text-label-sm transition-colors ${
                    active
                      ? 'bg-secondary text-on-secondary border-secondary'
                      : 'bg-surface border-outline-variant text-on-surface hover:border-secondary'
                  }`}
                >
                  {top.label}
                  {top.priceDelta > 0 && (
                    <span className="ml-1 opacity-85 tabular-nums">(+{formatINR(top.priceDelta)})</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor={`instr-${product.id}`} className="font-label text-label-md text-on-surface">
          {profileKey === 'bakery-box'
            ? 'Handwritten Gift Card Message (Optional)'
            : 'Special Instructions (Optional)'}
        </label>
        <textarea
          id={`instr-${product.id}`}
          rows={2}
          value={selection.instructions}
          onChange={(e) => setSelection((s) => ({ ...s, instructions: e.target.value }))}
          placeholder={
            profileKey === 'bakery-box'
              ? 'Warmest Christmas wishes to your family...'
              : 'Extra hot, light foam, or allergy note...'
          }
          className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface placeholder:text-on-surface-variant font-body text-body-sm focus:border-secondary focus:ring-1 focus:ring-secondary"
        />
      </div>

      {/* Quantity + Add to Bag */}
      <div className="pt-gutter-sm border-t border-dashed border-outline flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="inline-flex items-center gap-gutter-xs rounded-full bg-surface border border-outline-variant px-gutter-xs py-1">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-8 h-8 rounded-full hover:bg-surface-container text-on-surface flex items-center justify-center transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-label text-label-lg text-on-surface px-gutter-sm tabular-nums">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
            className="w-8 h-8 rounded-full hover:bg-surface-container text-on-surface flex items-center justify-center transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <button
          type="submit"
          disabled={product.soldOut}
          className={`flex-1 min-w-[200px] inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full font-label text-label-lg transition-colors duration-state-change ${
            product.soldOut
              ? 'bg-surface-container-high text-on-surface-variant border border-outline-variant cursor-not-allowed'
              : 'bg-primary text-on-primary hover:bg-secondary'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>
            {product.soldOut ? 'Sold Out Today' : `Add to Bag · ${formatINR(unitPrice * quantity)}`}
          </span>
        </button>
      </div>
    </form>
  );
}
