import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { CAFE_INFO } from '../../data/siteData';
import { HomeNeighborhoodMapSvg } from '../illustrations/StitchIllustrations';

export function VisitTeaserSection() {
  return (
    <section id="visit" className="py-section bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div id="reservations" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-secondary">
              Visit Us
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Find our little red awning on Pinewood Lane.
            </h2>

            <div className="flex flex-col gap-gutter-md text-on-surface-variant pt-gutter-xs">
              <div className="flex items-start gap-gutter-sm">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-title text-title-md text-on-surface block">
                    {CAFE_INFO.addressLine1}
                  </span>
                  <span className="font-body text-body-sm">Mumbai 400050</span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="tabular-nums">
                  <span className="font-title text-title-md text-on-surface block">
                    Winter Opening Hours
                  </span>
                  <span className="font-body text-body-sm">{CAFE_INFO.hoursSummary}</span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="tabular-nums">
                  <span className="font-title text-title-md text-on-surface block">
                    {CAFE_INFO.phone}
                  </span>
                  <span className="font-body text-body-sm">{CAFE_INFO.email}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <Link
                to="/visit"
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-state-change"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </Link>
              <Link
                to="/reservations"
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-surface-container-low text-on-surface border border-secondary hover:bg-surface-container font-label text-label-lg transition-colors duration-state-change"
              >
                <span>Reserve a Table</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Link
              to="/visit"
              className="block bg-surface-container p-gutter-md rounded-lg border border-outline-variant hover:border-secondary transition-colors"
            >
              <div className="relative w-full aspect-[16/9] bg-surface-container-low rounded-md overflow-hidden flex items-center justify-center">
                <HomeNeighborhoodMapSvg />
                <div className="absolute bottom-3 left-3 bg-surface-container-low border border-outline-variant px-gutter-md py-gutter-xs rounded-full flex items-center gap-gutter-xs">
                  <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
                  <span className="font-label text-label-md text-on-surface">
                    The Little Winter Bakehouse · No. 14
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
