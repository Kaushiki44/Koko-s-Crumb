export const CAFE_INFO = {
  name: 'The Little Winter Bakehouse',
  tagline: 'A little warmth in every cup.',
  addressLine1: '14 Pinewood Lane, Bandra West',
  addressLine2: 'Mumbai 400050, Maharashtra',
  landmark: 'Look for the cranberry awning beside Pali Hill Chapel',
  phone: '+91 22 2640 8194',
  email: 'hello@littlewinterbakehouse.in',
  hoursSummary: 'Mon–Fri: 8:00 am – 9:00 pm · Sat–Sun: 8:00 am – 10:00 pm',
  openingHours: [
    { day: 'Monday – Thursday', time: '8:00 AM – 9:30 PM', highlight: false },
    { day: 'Friday – Saturday', time: '8:00 AM – 11:00 PM', highlight: false },
    { day: 'Sunday Brunch', time: '8:30 AM – 10:00 PM', highlight: false },
    { day: 'Christmas Eve & Day', time: '9:00 AM – 8:00 PM', highlight: true },
  ],
};

export const CUSTOMER_REVIEWS = [
  {
    id: 'rev-1',
    quote:
      '“Stepping in from the evening chill feels like walking into a Christmas card. Their Gingerbread Cookie Latte is pure December comfort.”',
    author: '— Ananya Kapoor',
  },
  {
    id: 'rev-2',
    quote:
      '“The warm vanilla-glazed cinnamon rolls are pillowy and never overly sweet. We reserved the window table and stayed for two hours.”',
    author: '— Rohan & Meera',
  },
  {
    id: 'rev-3',
    quote:
      '“Picked up two Christmas Cookie Boxes for our family dinner—every ribbon, stamp, and spiced shortbread star felt so thoughtfully made.”',
    author: '— Tara Deshmukh',
  },
];

export const GALLERY_POSTCARDS = [
  {
    id: 'gal-1',
    src: '/images/gallery_pastry_box.jpg',
    alt: 'Festive pink and cream Christmas pastry gift box tied with a cranberry satin ribbon',
    caption: 'Ribboned Holiday Boxes',
    note: 'Packed with tissue & wax seal',
    colSpan: 'md:col-span-5',
  },
  {
    id: 'gal-2',
    src: '/images/gallery_cafe_counter.jpg',
    alt: 'Pastry counter with glass cloches, pink ceramic mugs, and glowing paper stars',
    caption: 'Morning Counter Cloches',
    note: '8:00 am fresh tray',
    colSpan: 'md:col-span-4',
  },
  {
    id: 'gal-3',
    src: '/images/hero_inspired_cup.jpg',
    alt: 'Steaming winter latte topped with whipped cream and a fresh ruby berry',
    caption: 'Velvet Winter Cocoa',
    note: 'Served steaming hot',
    colSpan: 'md:col-span-3',
  },
  {
    id: 'gal-4',
    src: '/images/storybook_hero_bakery.jpg',
    alt: 'The Little Winter Bakehouse storefront glowing with fairy lights in gentle winter snow',
    caption: 'No. 14 Pinewood Lane',
    note: 'Glowing till 9:00 pm',
    colSpan: 'md:col-span-6',
  },
  {
    id: 'gal-5',
    src: '/images/cozy_window_seat.jpg',
    alt: 'Cozy winter cafe window seat with soft fairy lights, a warm cup of coffee, and a hardcover book',
    caption: 'The Window Nook',
    note: 'Wool throws & storybooks',
    colSpan: 'md:col-span-6',
  },
  {
    id: 'gal-6',
    src: '/images/hero_bakery_interior.jpg',
    alt: 'Warm European-style bakery interior with glowing lamps and fresh pastries',
    caption: 'Evening Candlelight',
    note: 'Amber lamps & brass espresso',
    colSpan: 'md:col-span-4',
  },
  {
    id: 'gal-7',
    src: '/images/story_baker_hands.jpg',
    alt: 'Baker hands folding laminated pastry dough on a flour-dusted wooden table',
    caption: '4:00 AM Lamination',
    note: '27 layers of cultured butter',
    colSpan: 'md:col-span-4',
  },
  {
    id: 'gal-8',
    src: '/images/menu_raspberry_croissant.jpg',
    alt: 'Croissant drizzled with pink raspberry icing and topped with fresh raspberries',
    caption: 'Strawberry-Milk Glaze',
    note: 'Topped with winter berries',
    colSpan: 'md:col-span-4',
  },
];

export const SEATING_AREAS = [
  {
    id: 'Window Nook',
    title: 'Window Nook',
    desc: 'Fairy lights & street view · 2–4',
    icon: 'window',
    capacity: 4,
  },
  {
    id: 'Fireplace Corner',
    title: 'Fireplace Corner',
    desc: 'Velvet booth & hearth · 2–6',
    icon: 'chair',
    capacity: 6,
  },
  {
    id: 'Fairy-Light Patio',
    title: 'Fairy-Light Patio',
    desc: 'Heated garden terrace · 2–8',
    icon: 'deck',
    capacity: 8,
  },
];

export const TIME_SLOTS = [
  { time: '10:30 AM', available: true },
  { time: '12:30 PM', available: true },
  { time: '4:00 PM', available: true },
  { time: '6:30 PM', available: true },
  { time: '8:00 PM', available: true },
  { time: '9:00 PM', available: false, label: '9:00 PM (Full)' },
];

export const GUEST_COUNTS = [
  { value: '2 Guests', short: '2' },
  { value: '4 Guests', short: '4' },
  { value: '6 Guests', short: '6' },
  { value: '8 Guests', short: '8+' },
];

export const MAP_PINS = {
  bakehouse: {
    id: 'bakehouse',
    label: 'The Bakehouse',
    title: 'The Little Winter Bakehouse — Flagship Café',
    desc: '14 Pinewood Lane · Outdoor fairy-light patio & warm window seating.',
  },
  bus: {
    id: 'bus',
    label: 'Pali Hill Stop',
    title: 'Pali Hill Bus Stop (2 min walk)',
    desc: 'Right at the corner of Chapel Road — follow the scent of cinnamon rolls east.',
  },
  parking: {
    id: 'parking',
    label: 'Laneway Parking',
    title: 'Pinewood Laneway Parking (1 min walk)',
    desc: 'Complimentary 2-hour evening parking for dine-in and hamper pickups.',
  },
};
