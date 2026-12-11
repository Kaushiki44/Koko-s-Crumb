import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Music, ShoppingBag, X } from 'lucide-react';
import { BakeryRoofLogo } from '../illustrations/StitchIllustrations';
import { useCart } from '../../context/CartContext';
import { useChimesAudio } from '../../hooks/useChimesAudio';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Our Menu' },
  { to: '/story', label: 'Our Story' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/reservations', label: 'Reservations' },
  { to: '/visit', label: 'Visit Us' },
];

export function Navbar() {
  const { itemCount, bagPulseKey, setIsDrawerOpen } = useCart();
  const { isPlaying, toggle } = useChimesAudio();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-lg">
        {/* Illustrated Bakery Logo */}
        <Link
          to="/"
          className="flex items-center gap-gutter-sm min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary rounded-sm"
        >
          <span
            className="w-10 h-10 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <BakeryRoofLogo className="w-6 h-6 text-secondary" />
          </span>
          <span className="font-display text-title-md md:text-title-lg text-on-surface tracking-tight leading-tight truncate">
            The Little Winter Bakehouse
          </span>
        </Link>

        {/* Primary Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive
                  ? 'font-label text-label-lg text-secondary border-b-2 border-primary pb-0.5'
                  : 'font-label text-label-lg text-on-surface-variant hover:text-secondary transition-colors duration-state-change'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions: Music Toggle + Shopping Bag Counter + Mobile Menu */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={toggle}
            aria-pressed={isPlaying}
            aria-label="Toggle winter café music"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-colors duration-state-change"
          >
            <Music className="w-4 h-4 text-secondary" aria-hidden="true" />
            <span className="hidden sm:inline font-label text-label-md text-on-surface">
              {isPlaying ? 'Chimes On' : 'Chimes Off'}
            </span>
          </button>

          <div className="relative inline-flex items-center">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label={`Shopping bag with ${itemCount} items`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:border-secondary hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-colors duration-state-change ease-state-change"
            >
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            </button>
            <span
              key={bagPulseKey}
              role="status"
              aria-hidden="true"
              className="bag-pop absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-gutter-xs rounded-full bg-secondary text-on-secondary tabular-nums pointer-events-none"
            >
              <span className="font-label text-label-md leading-none">{itemCount}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:border-secondary hover:bg-surface-container transition-colors duration-state-change"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-surface-container-low border-t border-outline-variant px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `py-gutter-xs font-label text-label-lg ${
                  isActive ? 'text-secondary font-bold' : 'text-on-surface-variant hover:text-secondary'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-gutter-sm border-t border-dashed border-outline-variant flex flex-wrap gap-gutter-sm">
            <Link
              to="/gift-boxes"
              onClick={() => setMobileOpen(false)}
              className="px-gutter-md py-1.5 rounded-full bg-surface-container text-on-surface font-label text-label-sm"
            >
              Gift Boxes
            </Link>
            <Link
              to="/track"
              onClick={() => setMobileOpen(false)}
              className="px-gutter-md py-1.5 rounded-full bg-surface-container text-on-surface font-label text-label-sm"
            >
              Track Order
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="px-gutter-md py-1.5 rounded-full bg-surface-container text-on-surface font-label text-label-sm"
            >
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
