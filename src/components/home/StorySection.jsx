import React from 'react';
import { Link } from 'react-router-dom';
import { StoryStarOutlineSvg } from '../illustrations/StitchIllustrations';

export function StorySection() {
  return (
    <section id="story" className="py-section bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 relative">
            <div className="bg-surface-container p-gutter-md rounded-lg border border-outline-variant">
              <img
                src="/images/story_baker_hands.jpg"
                alt="Baker hands folding laminated pastry dough on a flour-dusted wooden table"
                className="w-full aspect-[4/3] object-cover rounded-md"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs">
              <StoryStarOutlineSvg className="w-5 h-5 text-primary shrink-0" />
              <span className="font-label text-label-md uppercase tracking-widest text-secondary">
                Our Story
              </span>
            </div>

            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Born from a love for slow December mornings.
            </h2>

            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              The Little Winter Bakehouse began as a tiny corner oven with pink-striped awnings, a brass espresso machine, and a handwritten chalkboard menu. Our founders wanted a place that felt like opening a beloved Christmas picture book.
            </p>

            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Every morning at four, we laminate cultured butter into crisp pastry dough, pipe vanilla-bean icing onto warm cinnamon rolls, and steep whole cardamom and ginger for our winter lattes.
            </p>

            <div className="pt-gutter-xs flex flex-wrap items-center gap-gutter-md">
              <Link
                to="/story"
                className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline-variant hover:border-secondary font-script text-script-md text-secondary transition-colors"
              >
                Baked with patience &amp; fairy lights
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
