export const CUSTOMIZATION_PROFILES = {
  'espresso-drink': {
    sizes: [
      { id: 'regular', label: 'Hot (Regular)', priceDelta: 0 },
      { id: 'large', label: 'Hot (Large)', priceDelta: 50 },
      { id: 'iced-regular', label: 'Iced (Regular)', priceDelta: 20 },
    ],
    milks: [
      { id: 'whole', label: 'Whole Milk', priceDelta: 0 },
      { id: 'oat', label: 'Oat Milk', priceDelta: 40 },
      { id: 'almond', label: 'Almond Milk', priceDelta: 40 },
    ],
    sugars: [
      { id: 'normal', label: 'Normal Sweet', priceDelta: 0 },
      { id: 'less', label: 'Less Sugar', priceDelta: 0 },
      { id: 'none', label: 'No Added Sugar', priceDelta: 0 },
    ],
    extraShots: [
      { id: '0', label: 'Standard Espresso', priceDelta: 0 },
      { id: '1', label: '+1 Espresso Shot', priceDelta: 55 },
      { id: '2', label: '+2 Espresso Shots', priceDelta: 100 },
    ],
    toppings: [
      { id: 'whipped-cream', label: 'Whipped Cream', priceDelta: 30 },
      { id: 'extra-ginger', label: 'Extra Ginger Spice', priceDelta: 20 },
      { id: 'nutmeg-dust', label: 'Fresh Nutmeg Dust', priceDelta: 0 },
    ],
  },
  'hot-chocolate': {
    sizes: [
      { id: 'regular', label: 'Regular Mug', priceDelta: 0 },
      { id: 'large', label: 'Cosy Large Mug', priceDelta: 60 },
    ],
    milks: [
      { id: 'whole', label: 'Whole Milk', priceDelta: 0 },
      { id: 'oat', label: 'Oat Milk', priceDelta: 40 },
      { id: 'almond', label: 'Almond Milk', priceDelta: 40 },
    ],
    sugars: [
      { id: 'normal', label: 'House Balance', priceDelta: 0 },
      { id: 'less', label: 'Less Sweet', priceDelta: 0 },
    ],
    toppings: [
      { id: 'whipped-cream', label: 'Garden Mint Whipped Cream', priceDelta: 30 },
      { id: 'candy-cane', label: 'Crushed Candy Cane', priceDelta: 25 },
      { id: 'marshmallows', label: 'Toasted Marshmallows', priceDelta: 35 },
    ],
  },
  milkshake: {
    sizes: [
      { id: 'regular', label: 'Tall Glass', priceDelta: 0 },
      { id: 'large', label: 'Shareable Jar', priceDelta: 75 },
    ],
    milks: [
      { id: 'gelato', label: 'House Vanilla Custard', priceDelta: 0 },
      { id: 'oat-gelato', label: 'Oat Gelato Base', priceDelta: 50 },
    ],
    sugars: [
      { id: 'normal', label: 'Standard', priceDelta: 0 },
      { id: 'less', label: 'Lightly Sweetened', priceDelta: 0 },
    ],
    toppings: [
      { id: 'chantilly', label: 'Chantilly Cream', priceDelta: 30 },
      { id: 'cocoa-nibs', label: 'Roasted Cocoa Nibs', priceDelta: 25 },
      { id: 'berry-compote', label: 'Extra Berry Compote', priceDelta: 35 },
    ],
  },
  pastry: {
    serving: [
      { id: 'warmed', label: 'Warmed in Oven', priceDelta: 0 },
      { id: 'room', label: 'Room Temperature', priceDelta: 0 },
    ],
    toppings: [
      { id: 'berry-compote', label: 'Extra Berry Compote', priceDelta: 35 },
      { id: 'vanilla-glaze', label: 'Extra Vanilla Bean Glaze', priceDelta: 25 },
      { id: 'clotted-cream', label: 'Whipped Cultured Butter', priceDelta: 30 },
    ],
  },
  'bakery-box': {
    ribbons: [
      { id: 'cranberry', label: 'Cranberry Satin Ribbon', priceDelta: 0 },
      { id: 'strawberry', label: 'Strawberry Milk Twine', priceDelta: 0 },
      { id: 'sage', label: 'Evergreen Sage Ribbon', priceDelta: 0 },
    ],
    toppings: [
      { id: 'gift-card', label: 'Handwritten Gift Card Included', priceDelta: 0 },
      { id: 'extra-cookies', label: '+2 Spiced Star Cookies', priceDelta: 90 },
    ],
  },
};

export function getDefaultCustomization(profileKey) {
  const profile = CUSTOMIZATION_PROFILES[profileKey] || CUSTOMIZATION_PROFILES.pastry;
  return {
    size: profile.sizes?.[0]?.label || null,
    milk: profile.milks?.[0]?.label || null,
    sugar: profile.sugars?.[0]?.label || null,
    extraShot: profile.extraShots?.[0]?.label || null,
    serving: profile.serving?.[0]?.label || null,
    ribbon: profile.ribbons?.[0]?.label || null,
    toppings: [],
    instructions: '',
  };
}

export function calculateCustomizedUnitPrice(basePrice, profileKey, selection) {
  const profile = CUSTOMIZATION_PROFILES[profileKey] || {};
  let delta = 0;

  if (selection?.size && profile.sizes) {
    const found = profile.sizes.find((o) => o.label === selection.size);
    if (found) delta += found.priceDelta;
  }
  if (selection?.milk && profile.milks) {
    const found = profile.milks.find((o) => o.label === selection.milk);
    if (found) delta += found.priceDelta;
  }
  if (selection?.extraShot && profile.extraShots) {
    const found = profile.extraShots.find((o) => o.label === selection.extraShot);
    if (found) delta += found.priceDelta;
  }
  if (Array.isArray(selection?.toppings) && profile.toppings) {
    selection.toppings.forEach((label) => {
      const found = profile.toppings.find((o) => o.label === label);
      if (found) delta += found.priceDelta;
    });
  }

  return basePrice + delta;
}

export function formatCustomizationSummary(selection) {
  if (!selection) return '';
  const parts = [];
  if (selection.milk) parts.push(selection.milk);
  if (selection.size) parts.push(selection.size);
  if (selection.serving) parts.push(selection.serving);
  if (selection.ribbon) parts.push(selection.ribbon);
  if (selection.extraShot && selection.extraShot !== 'Standard Espresso') {
    parts.push(selection.extraShot);
  }
  if (selection.sugar && selection.sugar !== 'Normal Sweet' && selection.sugar !== 'House Balance' && selection.sugar !== 'Standard') {
    parts.push(selection.sugar);
  }
  if (Array.isArray(selection.toppings) && selection.toppings.length > 0) {
    parts.push(...selection.toppings);
  }
  if (selection.instructions?.trim()) {
    parts.push(`Note: "${selection.instructions.trim()}"`);
  }
  return parts.join(' · ');
}
