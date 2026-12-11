import React, { useState } from 'react';
import {
  Bus,
  Check,
  Copy,
  Mail,
  MapPin,
  Minus,
  Navigation,
  ParkingSquare,
  Phone,
  Plus,
  Store,
} from 'lucide-react';
import { CAFE_INFO, MAP_PINS } from '../../data/siteData';
import { WavyIcingDivider } from '../../components/illustrations/StitchIllustrations';

export function VisitUsPage() {
  const [zoom, setZoom] = useState(100);
  const [selectedPin, setSelectedPin] = useState('bakehouse');
  const [copied, setCopied] = useState(false);

  const activePinInfo = MAP_PINS[selectedPin] || MAP_PINS.bakehouse;

  const handleCopyAddress = () => {
    const fullAddr = `${CAFE_INFO.addressLine1}, Mumbai 400050`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(fullAddr).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div>
      {/* 1. STORYBOOK VISIT US HERO */}
      <section className="relative bg-surface-container pt-section pb-section-lg overflow-hidden">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-script text-script-lg text-secondary">
              Step inside from the December chill
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Visit Our Little Bakehouse
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              Tucked along a quiet lane of fairy-lit trees in Bandra West, our pink-and-cream corner café smells of warm vanilla icing, toasted cinnamon, and freshly pulled espresso.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#interactive-map"
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-state-change"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <a
                href="tel:+912226408194"
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-surface-container-low border border-outline-variant text-on-surface hover:border-secondary font-label text-label-lg transition-colors duration-state-change"
              >
                <Phone className="w-4 h-4 text-secondary" aria-hidden="true" />
                <span className="tabular-nums">{CAFE_INFO.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-surface-container-low rounded-lg border-2 border-dashed border-outline p-gutter-md">
              <div className="overflow-hidden rounded-md">
                <img
                  src="/images/storybook_hero_bakery.jpg"
                  alt="The Little Winter Bakehouse storefront glowing with warm fairy lights and snow-dusted window displays"
                  className="w-full h-80 md:h-96 object-cover"
                />
              </div>
              <div className="pt-gutter-md flex items-center justify-between gap-gutter-sm">
                <span className="font-script text-script-md text-secondary">
                  {CAFE_INFO.addressLine1}
                </span>
                <span className="px-gutter-sm py-0.5 rounded-full bg-tertiary text-on-tertiary font-label text-label-sm uppercase">
                  Open Daily
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 leading-none pointer-events-none">
          <WavyIcingDivider />
        </div>
      </section>

      {/* 2. ADDRESS, OPENING HOURS & INTERACTIVE NEIGHBORHOOD MAP */}
      <section className="py-section bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Address & Contact Card */}
            <div className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-start justify-between gap-gutter-sm">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-secondary block mb-1">
                    Find Us Here
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Café Address &amp; Contact
                  </h2>
                </div>
                <span
                  className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <MapPin className="w-5 h-5 text-secondary" />
                </span>
              </div>

              <div className="divide-y divide-dashed divide-outline-variant">
                <div className="pb-gutter-md">
                  <p className="font-title text-title-md text-on-surface">{CAFE_INFO.addressLine1}</p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {CAFE_INFO.addressLine2}
                  </p>
                  <p className="font-script text-script-md text-secondary pt-1">
                    {CAFE_INFO.landmark}
                  </p>
                </div>

                <div className="py-gutter-md flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm">
                    <Phone className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                    <a
                      href="tel:+912226408194"
                      className="font-body text-body-md text-on-surface hover:text-secondary tabular-nums"
                    >
                      {CAFE_INFO.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-gutter-sm">
                    <Mail className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${CAFE_INFO.email}`}
                      className="font-body text-body-md text-on-surface hover:text-secondary"
                    >
                      {CAFE_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                <a
                  href="#interactive-map"
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-md transition-colors duration-state-change"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Open Directions</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-surface border border-outline-variant text-on-surface hover:border-secondary font-label text-label-md transition-colors duration-state-change"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-secondary" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4 text-secondary" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Address Copied' : 'Copy Address'}</span>
                </button>
              </div>
            </div>

            {/* Warm Opening Hours Card */}
            <div className="bg-surface-container rounded-lg border border-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
              <div>
                <span className="font-script text-script-md text-secondary block">
                  Fresh croissants out at 8:00 AM sharp!
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Winter Opening Hours
                </h2>
              </div>

              <dl className="divide-y divide-dashed divide-outline">
                {CAFE_INFO.openingHours.map((row) => (
                  <div
                    key={row.day}
                    className="py-gutter-sm flex items-baseline justify-between gap-gutter-md"
                  >
                    <dt
                      className={`font-title text-title-md ${
                        row.highlight ? 'text-secondary' : 'text-on-surface'
                      }`}
                    >
                      {row.day}
                    </dt>
                    <dd
                      className={`font-body text-body-md tabular-nums ${
                        row.highlight
                          ? 'text-secondary font-semibold'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {row.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Interactive Map & Photography Pair */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div
              id="interactive-map"
              className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-secondary block">
                    Interactive Neighbourhood Map
                  </span>
                  <h2 className="font-headline text-headline-sm text-on-surface">
                    Pinewood Lane &amp; Surroundings
                  </h2>
                </div>

                <div className="flex items-center gap-gutter-xs">
                  <button
                    type="button"
                    aria-label="Zoom out map"
                    onClick={() => setZoom((z) => Math.max(100, z - 20))}
                    className="w-9 h-9 rounded-full bg-surface border border-outline-variant text-on-surface hover:border-secondary flex items-center justify-center transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-label text-label-md text-on-surface-variant px-gutter-xs tabular-nums">
                    {zoom}%
                  </span>
                  <button
                    type="button"
                    aria-label="Zoom in map"
                    onClick={() => setZoom((z) => Math.min(140, z + 20))}
                    className="w-9 h-9 rounded-full bg-surface border border-outline-variant text-on-surface hover:border-secondary flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Stylized Storybook Map Canvas */}
              <div className="relative overflow-hidden rounded-md border border-outline-variant bg-surface">
                <div
                  className="transition-transform duration-state-change origin-center"
                  style={{ transform: `scale(${zoom / 100})` }}
                >
                  <svg
                    className="w-full h-80 block"
                    viewBox="0 0 720 360"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Illustrated neighbourhood map showing The Little Winter Bakehouse on Pinewood Lane"
                  >
                    <rect width="720" height="360" fill="#FFF6E9" />
                    <rect
                      x="460"
                      y="36"
                      width="210"
                      height="120"
                      rx="18"
                      fill="#A9B99C"
                      fillOpacity="0.28"
                      stroke="#A9B99C"
                      strokeWidth="1.5"
                      strokeDasharray="6 4"
                    />
                    <rect x="42" y="42" width="160" height="105" rx="14" fill="#F8DFDF" />
                    <rect x="240" y="42" width="175" height="105" rx="14" fill="#F8DFDF" />
                    <rect x="42" y="205" width="220" height="115" rx="14" fill="#F8DFDF" />
                    <rect x="315" y="210" width="355" height="110" rx="14" fill="#F8DFDF" />
                    <path d="M0 178 H720" stroke="#FFFCF8" strokeWidth="26" />
                    <path
                      d="M0 178 H720"
                      stroke="#E8CBD0"
                      strokeWidth="2"
                      strokeDasharray="8 6"
                    />
                    <path d="M220 0 V360" stroke="#FFFCF8" strokeWidth="22" />
                    <path d="M440 0 V360" stroke="#FFFCF8" strokeWidth="18" />
                    <text
                      x="256"
                      y="182"
                      fill="#6D3E47"
                      fontFamily="Nunito Sans, sans-serif"
                      fontSize="12"
                      fontWeight="700"
                      letterSpacing="1.2"
                    >
                      PINEWOOD LANE
                    </text>
                    <text
                      x="515"
                      y="100"
                      fill="#283321"
                      fontFamily="Caveat, cursive"
                      fontSize="18"
                      fontWeight="600"
                    >
                      Winter Rose Park
                    </text>
                  </svg>
                </div>

                {/* Interactive Map Pins */}
                <button
                  type="button"
                  onClick={() => setSelectedPin('bakehouse')}
                  className={`absolute left-[46%] top-[43%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border-2 font-label text-label-md transition-colors ${
                    selectedPin === 'bakehouse'
                      ? 'bg-primary text-on-primary border-surface-container-low'
                      : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-secondary'
                  }`}
                >
                  <Store className="w-4 h-4" aria-hidden="true" />
                  <span>The Bakehouse</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPin('bus')}
                  className={`absolute left-[24%] top-[68%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-gutter-xs px-gutter-sm py-1 rounded-full border font-label text-label-sm transition-colors ${
                    selectedPin === 'bus'
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-secondary'
                  }`}
                >
                  <Bus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pali Hill Stop</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPin('parking')}
                  className={`absolute left-[74%] top-[68%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-gutter-xs px-gutter-sm py-1 rounded-full border font-label text-label-sm transition-colors ${
                    selectedPin === 'parking'
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-secondary'
                  }`}
                >
                  <ParkingSquare className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Laneway Parking</span>
                </button>
              </div>

              {/* Selected Pin Readout */}
              <div className="bg-surface-container rounded-md border border-outline-variant px-gutter-md py-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                <div>
                  <p className="font-title text-title-md text-on-surface">{activePinInfo.title}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {activePinInfo.desc}
                  </p>
                </div>
                <span className="font-script text-script-md text-secondary shrink-0">
                  Tap pins to explore
                </span>
              </div>
            </div>

            {/* Cozy Winter Photography Pair */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <figure className="bg-surface-container-low rounded-md border border-outline-variant p-gutter-sm flex flex-col gap-gutter-xs">
                <div className="overflow-hidden rounded-sm">
                  <img
                    src="/images/cozy_window_seat.jpg"
                    alt="Cozy window seat with warm coffee and pastries looking out at winter lights"
                    className="w-full h-52 object-cover hover:scale-105 transition-transform duration-image-hover ease-image-hover"
                  />
                </div>
                <figcaption className="font-script text-script-md text-secondary px-1">
                  Our favourite window nook
                </figcaption>
              </figure>

              <figure className="bg-surface-container-low rounded-md border border-outline-variant p-gutter-sm flex flex-col gap-gutter-xs">
                <div className="overflow-hidden rounded-sm">
                  <img
                    src="/images/hero_bakery_interior.jpg"
                    alt="Warm European-style bakery interior with glowing lamps and fresh pastries"
                    className="w-full h-52 object-cover hover:scale-105 transition-transform duration-image-hover ease-image-hover"
                  />
                </div>
                <figcaption className="font-script text-script-md text-secondary px-1">
                  Evening glow inside the café
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
