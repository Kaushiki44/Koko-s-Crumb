import React from 'react';
import { Link } from 'react-router-dom';
import { BakeryRoofLogo } from '../illustrations/StitchIllustrations';
import { CAFE_INFO } from '../../data/siteData';

export function Footer() {
  return (
    <footer className="bg-secondary text-on-secondary">
      <div className="max-w-7xl mx-auto px-gutter-lg py-section">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-strawberry-milk/30">
          <div className="md:col-span-5 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <BakeryRoofLogo className="w-5 h-5 text-secondary" withStar={false} />
              </span>
              <span className="font-display text-headline-sm text-on-secondary">
                {CAFE_INFO.name}
              </span>
            </div>
            <p className="font-script text-script-md text-blush-pink">“{CAFE_INFO.tagline}”</p>
            <p className="font-body text-body-sm text-on-secondary max-w-sm">
              A Christmas storybook bakery and neighbourhood café serving freshly baked pastries, festive drinks, and warm hospitality.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md uppercase tracking-widest text-blush-pink">
              Explore
            </h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-on-secondary">
              <li>
                <Link to="/" className="hover:text-blush-pink transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-blush-pink transition-colors">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link to="/gift-boxes" className="hover:text-blush-pink transition-colors">
                  Gift Boxes
                </Link>
              </li>
              <li>
                <Link to="/story" className="hover:text-blush-pink transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-blush-pink transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/reservations" className="hover:text-blush-pink transition-colors">
                  Reservations
                </Link>
              </li>
              <li>
                <Link to="/visit" className="hover:text-blush-pink transition-colors">
                  Visit Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md uppercase tracking-widest text-blush-pink">
              Contact &amp; Social
            </h3>
            <p className="font-body text-body-sm text-on-secondary">
              {CAFE_INFO.addressLine1}, Mumbai 400050
            </p>
            <p className="font-body text-body-sm text-on-secondary tabular-nums">
              {CAFE_INFO.phone} · {CAFE_INFO.email}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs font-label text-label-md">
              <Link to="/cart" className="hover:text-blush-pink transition-colors">
                Your Bag
              </Link>
              <Link to="/track" className="hover:text-blush-pink transition-colors">
                Track Order
              </Link>
              <Link to="/contact" className="hover:text-blush-pink transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-on-secondary">
          <p>© 2026 {CAFE_INFO.name}. All rights reserved.</p>
          <p className="font-script text-script-md text-blush-pink">Baked with love this Christmas</p>
        </div>
      </div>
    </footer>
  );
}
