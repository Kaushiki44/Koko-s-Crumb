# PROJECT_PLAN.md — The Little Winter Bakehouse

## 1. Architecture & Tech Stack

- **Framework:** React 18 + Vite (JavaScript)
- **Styling:** Tailwind CSS v3 with exact Stitch design tokens (`src/styles/tokens.css` & `tailwind.config.js`)
- **Routing:** `react-router-dom`
- **Motion:** `framer-motion` (respecting `prefers-reduced-motion` and Stitch motion curves)
- **Icons:** `lucide-react` + bespoke Stitch inline SVGs (`src/components/illustrations/`)
- **State Management:** React Context API (`CartContext`, `CafeContext`) backed by `localStorage`
- **Backend Readiness:** Service layer (`src/services/`) with clean async interfaces (`menuService`, `orderService`, `reservationService`) ready to swap mock `localStorage` data for Node.js + Express + MongoDB REST APIs.

---

## 2. Application Routes & Stitch Alignment

### Public Website
| Page | Route | Stitch Reference | Notes |
|---|---|---|---|
| **Homepage** | `/` | `Home` (`node_15345271949153670591`) | 1:1 implementation of all 12 Stitch bands + working CTAs & interactive tabs/cart/newsletter |
| **Our Menu** | `/menu` | `Menu (Desktop)` & `Menu (Mobile)` | Torn-paper croissant sheet + 9 category tabs + search + dietary chips + price/sort + responsive mobile horizontal layout |
| **Category Listing** | `/menu/:category` | `Menu (Desktop)` | Pre-filtered category view with category intro header |
| **Product Details** | `/product/:slug` | Extended from Stitch Menu & Cards | Full product story, nutrition/dietary badges, customization builder, Add to Bag |
| **Our Story** | `/story` | Extended from Stitch Home `#story` & `#cozy-corner` | Founders' winter story, 4:00 am baking timeline, craft principles |
| **Gallery** | `/gallery` | Extended from Stitch Home `#gallery` | Curated masonry/postcard grid with lightbox modal using Stitch photography |
| **Reservations** | `/reservations` | `Reservations` (`node_7116741968088036480`) | 1:1 Stitch 2-col layout: seating area cards, date, party size, time slots, validation, live summary, confirmation ticket |
| **Visit Us** | `/visit` | `Visit Us` (`node_13089663632190322137`) | 1:1 Stitch hero, wavy divider, address/hours cards, interactive SVG Pinewood Lane map with zoom & pin selector |
| **Gift Boxes** | `/gift-boxes` | Extended from Stitch Menu/Cart cards | Curated festive hampers, ribbon & handwritten note selector |
| **Contact** | `/contact` | Extended from Stitch Visit Us & Newsletter | Inquiry form, private events/catering notes, direct contact details |

### Ordering
| Page | Route | Stitch Reference | Notes |
|---|---|---|---|
| **Shopping Cart** | `/cart` | `Cart` (`node_882860508550839190`) | 1:1 Stitch cart rows, quantity stepper, gift note, order summary, illustrated empty state |
| **Checkout** | `/checkout` | Extended from Stitch Cart & Reservations | Customer details, Dine-In / Pickup / Delivery selection, payment method, mock success/failure simulation |
| **Payment Status** | `/payment-status` | Extended from Stitch Card/Feedback | Simulates processing, success redirect, or retryable mock payment failure |
| **Order Confirmation** | `/order-confirmation/:orderId` | Extended from Stitch Reservations ticket | Scalloped/dashed receipt ticket with items, pickup/dine-in info & track CTA |
| **Order Tracking** | `/track` & `/track/:orderId` | Extended from Stitch Design System | Order lookup + 5-step status progress (`Received → Confirmed → Preparing → Ready → Completed`) + ETA |

---

## 3. Implementation Milestones

### Milestone 1: Foundation, Docs & Shell
- Inspect all Stitch screens and extract design system & 17 image assets.
- Author `DESIGN.md`, `PROJECT_PLAN.md`, `COMPONENT_MAP.md`.
- Initialize React + Vite + Tailwind CSS + React Router + Framer Motion + Lucide React.
- Configure exact Stitch Tailwind tokens, Google Fonts (`Fraunces`, `Nunito Sans`, `Caveat`), custom SVG illustrations, shared `PublicLayout` (Announcement Bar, Sticky Header, Mobile Nav Drawer, Cart Drawer, Footer), `CartContext` (`localStorage`), and `Homepage`.

### Milestone 2: Core Public Website
- Implement `/menu` & `/menu/:category` (matching `Menu (Desktop)` & `Menu (Mobile)` 1:1).
- Implement `/product/:slug` and `CustomizationModal`.
- Implement `/story`, `/gallery`, `/visit` (1:1 Stitch `Visit Us`), `/gift-boxes`, and `/contact`.

### Milestone 3: Cart, Checkout & Order Status
- Implement `/cart` (1:1 Stitch `Cart`) & interactive `CartDrawer` synced via `CartContext`.
- Implement `/checkout`, `/payment-status` (mock success & failure states), `/order-confirmation/:orderId`, and `/track/:orderId`.

### Milestone 4: Reservations & Polish
- Implement `/reservations` (1:1 Stitch `Reservations` with real validation, slot availability, live summary, booking persistence).
- Responsive refinement, animation polish, accessibility, and end-to-end verification.
