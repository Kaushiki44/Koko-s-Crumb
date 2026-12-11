# COMPONENT_MAP.md — The Little Winter Bakehouse

## 1. Directory Structure

```text
cafe-app/
├── public/
│   └── images/                  # All 17 extracted Stitch raster assets
├── docs/
│   └── stitch-references/       # Preserved Stitch HTML structure files for visual QC
├── src/
│   ├── components/
│   │   ├── ui/                  # Stitch design-system primitives (Button, Badge, InputField)
│   │   ├── illustrations/       # Custom Stitch inline SVGs (BakeryRoofLogo, FourPointStar, FivePointStar, CandyCaneSvg, GingerbreadSvg, CroissantSketchSvg, RibbonBoxIllustration, WavyIcingDivider, TornPaperTopEdge, TornPaperBottomEdge, SnowfallLayer)
│   │   ├── layout/              # AnnouncementBar, Navbar, Footer
│   │   ├── menu/                # TornPaperSheet, ProductCard, MenuFilterBar, ProductCustomizationForm, CustomizationModal
│   │   ├── cart/                # CartDrawer
│   │   └── home/                # HeroSection, ChristmasSpecialsSection, CategoryShowcaseSection, StorySection, CozyCornerSection, GalleryPreviewSection, ReviewsSection, VisitTeaserSection, NewsletterSection
│   ├── context/
│   │   ├── CartContext.jsx      # Cart items, customizations, gift note, localStorage sync
│   │   └── CafeContext.jsx      # Menu items, orders, reservations
│   ├── data/
│   │   ├── menuData.js          # Centralized product catalog, categories, dietary tags, customization schemas
│   │   └── siteData.js          # Hours, address, reviews, gallery postcards, seating areas, time slots
│   ├── hooks/
│   │   └── useChimesAudio.js    # Optional gentle Web Audio winter chimes synthesizer (opt-in on click)
│   ├── layouts/
│   │   └── PublicLayout.jsx     # AnnouncementBar + Sticky Navbar + Main + Footer + CartDrawer
│   ├── pages/
│   │   ├── public/              # HomePage, MenuPage, ProductDetailsPage, StoryPage, GalleryPage, ReservationsPage, VisitUsPage, GiftBoxesPage, ContactPage
│   │   └── ordering/            # CartPage, CheckoutPage, PaymentStatusPage, OrderConfirmationPage, OrderTrackingPage
│   ├── services/                # Backend-ready API abstraction layer (localStorage now, Express/MongoDB later)
│   │   ├── apiClient.js
│   │   ├── menuService.js
│   │   ├── orderService.js
│   │   └── reservationService.js
│   ├── styles/
│   │   └── index.css            # Tailwind directives + Stitch keyframes (snow-drift, bag-pop)
│   ├── utils/
│   │   ├── formatCurrency.js    # ₹ INR formatter with en-IN locale
│   │   └── customizationUtils.js# Relevant customization option resolver & price calculator
│   ├── App.jsx
│   └── main.jsx
├── DESIGN.md
├── PROJECT_PLAN.md
├── COMPONENT_MAP.md
├── tailwind.config.js
└── package.json
```

---

## 2. Core Component Contracts & Relationships

### UI Primitives (`src/components/ui/`)
- **`Button`**: Variants `primary` (`bg-primary text-on-primary rounded-full`), `secondary` (`bg-surface-container-low border-secondary text-on-surface rounded-full`), `outline` (`border-outline-variant`), `ghost`.
- **`Badge`**: Variants `cranberry`, `sage`, `blush`, `outline`, `soldout`.
- **`InputField`**: Label + input + optional left icon + optional hint/error message.

### Layout Components (`src/layouts/` & `src/components/layout/`)
- **`PublicLayout`** wraps all pages:
  - Renders `AnnouncementBar`
  - Renders `Navbar` with active-route underline (`border-b-2 border-primary`), `Chimes Off/On` Web Audio chime toggle, `ShoppingBag` button with animated `bag-pop` numeric badge, and responsive mobile drawer button.
  - Renders `CartDrawer` (slide-over preview accessible from any page).
  - Renders `Footer` (`bg-secondary text-on-secondary`).

### Context & State Relationships
- **`CartContext`**:
  - `items`: Array of `{ cartItemId, productId, name, image, basePrice, unitPrice, quantity, badge, customizations, customizationText }`
  - `giftNote`: String
  - `isDrawerOpen`: Boolean
  - Derived totals: `itemCount`, `subtotal`, `packaging` (`₹45` when `itemCount > 0`), `tax` (`Math.round(subtotal * 0.05)`), `total`.
- **`CafeContext`**:
  - `menuItems`, `orders`, `reservations`, `placeOrder`, `addReservation`.

### Customization Architecture (`src/utils/customizationUtils.js`)
Each product declares `customizationProfile`:
- `'espresso-drink'` → Size, Milk, Sugar, Extra Shots, Toppings, Special Instructions.
- `'hot-chocolate'` → Size, Milk, Sugar, Toppings, Special Instructions.
- `'milkshake'` → Size, Base/Milk, Sweetness, Toppings, Special Instructions.
- `'pastry'` → Serving (`Room Temperature` / `Warmed in Oven`), Add-ons, Special Instructions.
- `'bakery-box'` → Ribbon Color, Festive Extras, Handwritten Card Message.
