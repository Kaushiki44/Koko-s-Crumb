import React from 'react';
import { Link } from 'react-router-dom';
import {
  CandyCaneSvg,
  FivePointStar,
  SnowfallLayer,
  WavyIcingDivider,
} from '../illustrations/StitchIllustrations';

export function HeroSection() {
  return (
    <section className="relative bg-surface-container overflow-hidden">
      <SnowfallLayer />

      <div className="relative max-w-7xl mx-auto px-gutter-lg py-section lg:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Storybook Copy & CTAs */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface-container-low border border-outline-variant text-secondary">
                <FivePointStar className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="font-label text-label-md uppercase tracking-wider">
                  Christmas Bakery &amp; Café
                </span>
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              A little warmth in every cup.
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Freshly baked happiness, served warm this winter. Step inside our snow-dusted neighbourhood bakery for spiced lattes, butter-flaky pastries, and cozy December magic.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-primary text-on-primary border border-primary hover:bg-secondary hover:border-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">Explore the Menu</span>
              </Link>

              <Link
                to="/story"
                className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-surface-container-low text-on-surface border border-secondary hover:bg-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-colors duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">Discover Our Story</span>
              </Link>
            </div>

            {/* Handwritten Note + Candy Cane Illustration */}
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <CandyCaneSvg className="w-6 h-6 text-primary shrink-0" />
              <span className="font-script text-script-md text-secondary">
                Fresh cinnamon rolls out of the oven every morning at 8:00 am
              </span>
            </div>
          </div>

          {/* Right Storybook Illustrated Bakery Scene */}
          <div className="lg:col-span-7 relative">
            <div className="bg-surface-container-low p-gutter-md rounded-lg border border-outline-variant shadow-sm">
              <div className="relative overflow-hidden rounded-md">
                <img
                  src="/images/storybook_hero_bakery.jpg"
                  alt="Whimsical storybook illustration of The Little Winter Bakehouse storefront glowing with fairy lights in gentle winter snow"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
              <div className="pt-gutter-md px-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-script text-script-md text-secondary">
                  14 Pinewood Lane · Glowing till 9:00 pm
                </span>
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-tertiary text-on-tertiary">
                  <span className="font-label text-label-sm uppercase">Holiday Menu Live</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <WavyIcingDivider />
    </section>
  );
}
