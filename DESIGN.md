# DESIGN.md — The Little Winter Bakehouse

**Single Source of Truth:** Google Stitch Project `10732240362030726332` ("The Little Winter Bakehouse")  
**Design System Asset:** `assets/canvas_node_node_14627100197899728058`

---

## 1. Design Philosophy & Aesthetic

The Little Winter Bakehouse feels like stepping into a cute, magical Christmas storybook bakery—snow-covered windows glowing with fairy lights, strawberry-milk and cranberry ribbons, gingerbread characters, candy canes, and handwritten winter notes.

- **Aesthetic:** Soft, warm, whimsical, and approachable. Never a dark luxury coffee shop or rustic brown bakery.
- **Surface Feel:** Warm vanilla pastry paper (`#FFF6E9` / `#FFFCF8`) and strawberry-blush cardstock (`#F8DFDF` / `#F3C5CA`), paired with deep cranberry ink (`#5C1B28` / `#6D3E47`).
- **Voice & Copy:** Warm, whimsical, welcoming (*"A little warmth in every cup."*, *"Freshly baked happiness, served warm this winter."*).
- **Pricing Format:** Indian Rupees (`₹`) rendered with `tabular-nums` (e.g., `₹320`, `₹295`).
- **Illustrations:** Hand-drawn custom inline SVGs (4-point stars, bakery roof & archway emblem, candy cane, gingerbread man, croissant sketch, ribboned gift box, wavy icing dividers, torn-paper edges) — never random emojis.

---

## 2. Color Palette (Exact Stitch Tokens)

| Token | Hex | Role / Usage |
|---|---|---|
| `cherry-red` | `#C94B59` | Cheerful cherry red (alias for `primary`) |
| `cranberry` | `#A9364B` | Deeper cranberry (alias for `secondary` & `accent`) |
| `strawberry-milk` | `#F3C5CA` | Soft strawberry milk (`surface-container-high`) |
| `blush-pink` | `#F8DFDF` | Blush pink (`surface-container`) |
| `vanilla-cream` | `#FFF6E9` | Warm vanilla pastry paper (`surface`) |
| `soft-sage` | `#A9B99C` | Gentle evergreen sage (`tertiary`) |
| `warm-white` | `#FFFCF8` | Elevated warm cardstock (`surface-container-low`) |
| `primary` | `#C94B59` | Primary buttons, active category pills, active borders |
| `on-primary` | `#FFFEFE` | Text & icons on primary buttons |
| `secondary` | `#A9364B` | Hover states on primary, footer background, announcement bar, script highlights, numeric bag badge |
| `on-secondary` | `#FFFCF8` | Text & icons on secondary surfaces |
| `tertiary` | `#A9B99C` | Seasonal/wreath badges ("Holiday Menu Live", "Winter Ribbon", "Limited Batch", "Confirmed") |
| `on-tertiary` | `#283321` | Deep forest ink on soft sage |
| `accent` | `#A9364B` | Focus outlines, interactive card hover borders |
| `on-accent` | `#FFFCF8` | Text on accent |
| `surface` | `#FFF6E9` | Default page background, sticky header, inputs |
| `surface-container-low` | `#FFFCF8` | Elevated cards, torn-paper menu sheet, photo frames |
| `surface-container` | `#F8DFDF` | Hero bands, menu showcase section, alternating cards, order summary |
| `surface-container-high` | `#F3C5CA` | Featured alternating cards, newsletter band, sold-out chips |
| `on-surface` | `#5C1B28` | Primary headings, body titles, high-emphasis ink |
| `on-surface-variant` | `#6D3E47` | Supporting copy, descriptions, nav links |
| `outline` | `#8F646C` | Dashed receipt/sheet borders, secondary dividers |
| `outline-variant` | `#E8CBD0` | Subtle 1px card borders, hairline dividers, input borders |
| `error` | `#BA1A1A` | Validation & error states |
| `on-error` | `#FFFFFF` | Text on error |

---

## 3. Typography System

Three Google Fonts families:
- **Display / Headline / Title:** `"Fraunces", sans-serif` (weights 500, 600, 700, italic 500)
- **Body / Label / UI:** `"Nunito Sans", sans-serif` (weights 400, 600, 700, italic 400)
- **Script / Baker's Notes:** `"Caveat", sans-serif` (weights 500, 600, 700)
- **Icons:** Lucide React (replacing static Material Symbols while matching icon semantics and sizing) + exact Stitch inline SVGs for bespoke illustrations.

| Token | Family | Size | Line Height | Letter Spacing | Weight |
|---|---|---|---|---|---|
| `display-lg` | Fraunces | `64px` | `70px` | `-1px` | `600` |
| `display-lg-mobile` | Fraunces | `34px` | `40px` | `-0.5px` | `600` |
| `display-md` | Fraunces | `48px` | `54px` | `-0.75px` | `600` |
| `display-md-mobile` | Fraunces | `30px` | `36px` | `-0.5px` | `600` |
| `headline-lg` | Fraunces | `36px` | `44px` | `-0.5px` | `600` |
| `headline-lg-mobile` | Fraunces | `28px` | `34px` | `-0.25px` | `600` |
| `headline-md` | Fraunces | `28px` | `34px` | `-0.25px` | `600` |
| `headline-sm` | Fraunces | `22px` | `28px` | `0px` | `600` |
| `title-lg` | Fraunces | `20px` | `26px` | `0px` | `600` |
| `title-md` | Nunito Sans | `16px` | `24px` | `0.1px` | `700` |
| `body-lg` | Nunito Sans | `18px` | `28px` | `0px` | `400` |
| `body-md` | Nunito Sans | `16px` | `26px` | `0px` | `400` |
| `body-sm` | Nunito Sans | `14px` | `22px` | `0.1px` | `400` |
| `label-lg` | Nunito Sans | `14px` | `20px` | `0.4px` | `600` |
| `label-md` | Nunito Sans | `12px` | `16px` | `0.6px` | `600` |
| `label-sm` | Nunito Sans | `12px` | `16px` | `0.8px` | `700` |
| `script-lg` | Caveat | `28px` | `34px` | `0px` | `600` |
| `script-md` | Caveat | `22px` | `28px` | `0px` | `600` |

---

## 4. Layout, Spacing, Shapes & Elevation

- **Container Width:** Fixed max-width editorial grid `max-w-7xl` (`1280px`), centered, horizontal padding `px-gutter-lg` (`24px`) on desktop and `px-gutter-md` (`16px`) on mobile.
- **Spacing Scale (8px base):**
  - `gutter-xs`: `4px`
  - `gutter-sm`: `8px`
  - `gutter-md`: `16px`
  - `gutter-lg`: `24px`
  - `gutter-xl`: `32px`
  - `section`: `64px`
  - `section-lg`: `96px`
  - `page-margin`: `32px`
- **Border Radii:**
  - `none`: `0px`
  - `xs`: `4px` (text inputs)
  - `sm`: `8px` (card image thumbnails, header focus frame)
  - `DEFAULT`: `12px`
  - `md`: `16px` (pastry cards, review cards, menu panels, seating cards)
  - `lg`: `24px` (hero frame, section showcase panels, forms)
  - `full`: `9999px` (all pill buttons, badges, search inputs, category/dietary chips)
- **Elevation & Depth:** Tonal paper layering (`surface` vs `surface-container-low` vs `surface-container` vs `surface-container-high`), `1px` `outline-variant` (`#E8CBD0`) borders, `2px dashed` `outline` (`#8F646C`) storybook framing, and minimal `shadow-sm` on the hero scene frame. **No `backdrop-blur`, no heavy black shadows, no dark themes.**

---

## 5. Motion & Micro-Interactions

- **State Change:** `200ms`, `ease-out` (button hover/active, border transitions, tab switching)
- **Image Hover:** `400ms`, `cubic-bezier(0.22, 1, 0.36, 1)` (`hover:scale-105` inside `overflow-hidden`)
- **Surface Enter:** `300ms`, `cubic-bezier(0.2, 0, 0, 1)` (drawer, modal, page/panel reveal)
- **Hero Snowfall:** Gentle CSS `snow-drift` (`11s linear infinite`) falling circular flakes at `bg-surface-container-low/70-80`, automatically paused/reduced under `prefers-reduced-motion: reduce`.
- **Bag Counter Pop:** `badge-pop` (`280ms ease-out`, scale `1 -> 1.22 -> 1`) when items are added.

---

## 6. Stitch Screen Inventory & Flow Mapping

| Stitch Screen | ID | Dimensions | Primary Route(s) |
|---|---|---|---|
| **Home** | `node_15345271949153670591` | `1280×5782` | `/` |
| **Menu (Desktop)** | `node_15394402294175914170` | `1280×3731` | `/menu`, `/menu/:category` |
| **Menu (Mobile)** | `node_17669840739224531615` | `624×1732` | Mobile responsive breakpoint of `/menu` |
| **Visit Us** | `node_13089663632190322137` | `1280×2038` | `/visit` (and `/contact` extension) |
| **Cart** | `node_882860508550839190` | `1280×1402` | `/cart` (plus slide-over `CartDrawer`) |
| **Reservations** | `node_7116741968088036480` | `1280×1821` | `/reservations` |

### Navigation & User Flows
- **Top Shell (every public/ordering page):**
  1. **Announcement Bar:** Cranberry (`#A9364B`) strip with two 4-point star SVGs: `"THE CHRISTMAS COLLECTION HAS ARRIVED!"`
  2. **Sticky Header:** Illustrated bakery roof logo + `"The Little Winter Bakehouse"` → Primary links (`Home`, `Our Menu`, `Our Story`, `Gallery`, `Reservations`, `Visit Us`) + mobile drawer toggle → Right actions (`Chimes Off/On` music toggle pill + `Shopping Bag` icon button with numeric cranberry counter badge).
  3. **Footer:** Cranberry (`#A9364B`) background, 3-column layout (Brand & tagline `"A little warmth in every cup."`, Explore links including Gift Boxes, Contact & Social with `14 Pinewood Lane, Bandra West, Mumbai 400050`), bottom copyright bar (`© 2026 The Little Winter Bakehouse. All rights reserved.` + `"Baked with love this Christmas"` in Caveat).
- **Home Page Sections (12-part editorial rhythm):**
  1. Announcement Bar
  2. Sticky Navigation
  3. Storybook Hero (`bg-surface-container`) with snowfall, postage-stamp badge, Fraunces `display-lg`, 2 CTAs (`Explore the Menu`, `Discover Our Story`), candy cane + Caveat morning note, framed hero bakery illustration (`14 Pinewood Lane · Glowing till 9:00 pm` + `Holiday Menu Live`), bottom Wavy Icing SVG Divider.
  4. Christmas Specials (`bg-surface`): 4-column card grid alternating `surface-container`, `surface-container-low`, `surface-container-high`, `surface-container-low` card surfaces (`Gingerbread Cookie Latte ₹320`, `Peppermint Hot Chocolate ₹295`, `Cinnamon Roll with Vanilla Glaze ₹260`, `Christmas Berry Danish ₹285`).
  5. Menu Category Showcase (`bg-surface-container`, `border-y`): Interactive 3-tab showcase (`Coffee & Warm Sips`, `Fresh from the Oven`, `Shakes & Sweet Things`) with photo + editorial description + 3-row dashed price preview.
  6. Our Story (`bg-surface`): 2-column image (`story_baker_hands.jpg`) + story copy + Caveat pill (`"Baked with patience & fairy lights"`).
  7. The Cozy Corner (`bg-surface-container-low`, `border-y`): Full-width rounded photo card (`cozy_window_seat.jpg`) with cranberry gradient scrim (`from-on-surface/95 via-on-surface/70 to-transparent`).
  8. Gallery Preview (`bg-surface`): Asymmetric 12-col postcard photo grid (5 cols / 4 cols / 3 cols).
  9. Customer Reviews (`bg-surface-container`, `border-y`): 3-column 5-star review cards signed in Caveat (`Ananya Kapoor`, `Rohan & Meera`, `Tara Deshmukh`).
  10. Visit Us & Reservations Teaser (`bg-surface`): Address, Winter Opening Hours, Phone/Email + `Get Directions` & `Reserve a Table` CTAs + Illustrated SVG neighbourhood map of Pinewood Lane.
  11. Newsletter (`bg-surface-container-high`): *"Letters from our little bakery"* centered email form.
  12. Footer (`bg-secondary`).

---

## 7. Stitch Image Asset Inventory

All 17 raster assets extracted directly from Stitch (`public/images/`):
- `storybook_hero_bakery.jpg` — Storybook snowy bakery storefront glowing with fairy lights
- `special_gingerbread_latte.jpg` — Gingerbread Cookie Latte with spiced star cookie
- `special_peppermint_cocoa.jpg` — Peppermint Hot Chocolate with candy cane
- `special_cinnamon_roll.jpg` — Warm Cinnamon Roll with vanilla glaze
- `special_berry_danish.jpg` — Christmas Berry Danish with cranberry-blackberry compote
- `category_coffee_brews.jpg` — Pour-over coffee & ceramic cup
- `category_freshly_baked.jpg` — Cultured butter croissants & brioche
- `category_creamy_shakes.jpg` — Strawberry milkshake & dark cocoa shakes
- `story_baker_hands.jpg` — Baker's hands folding laminated pastry dough
- `cozy_window_seat.jpg` — Cozy window nook with fairy lights & coffee
- `menu_raspberry_croissant.jpg` — Raspberry glazed croissant
- `menu_matcha_croissant.jpg` — Pistachio matcha glazed croissant
- `menu_iced_latte.jpg` — Iced winter cinnamon latte
- `gallery_pastry_box.jpg` — Festive pink & cream pastry box with cranberry ribbon
- `gallery_cafe_counter.jpg` — Pastry counter with glass cloches & paper stars
- `hero_inspired_cup.jpg` — Steaming winter latte / salted caramel velvet cocoa with ruby berry
- `hero_bakery_interior.jpg` — Warm bakery interior with glowing lamps
