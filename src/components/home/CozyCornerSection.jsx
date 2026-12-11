import React from 'react';

export function CozyCornerSection() {
  return (
    <section className="py-section bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="relative rounded-lg overflow-hidden min-h-[440px] flex items-end border border-outline-variant">
          <img
            src="/images/cozy_window_seat.jpg"
            alt="Cozy winter cafe window seat with soft fairy lights, a warm cup of coffee, and a hardcover book"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/95 via-on-surface/70 to-transparent" />
          <div className="relative p-gutter-xl max-w-xl flex flex-col gap-gutter-sm">
            <span className="font-script text-script-lg text-strawberry-milk">
              Window seats always warm
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-primary text-balance">
              The Cozy Corner
            </h2>
            <p className="font-body text-body-md text-on-primary text-pretty">
              Curl up in our cushioned window nook with a wool throw, a borrowed storybook from our oak shelf, and a steaming mug of peppermint cocoa while fairy lights twinkle overhead.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
