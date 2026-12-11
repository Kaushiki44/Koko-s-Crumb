import React from 'react';
import { Link } from 'react-router-dom';
import {
  CandyCaneSvg,
  StoryStarOutlineSvg,
  WavyIcingDivider,
} from '../../components/illustrations/StitchIllustrations';
import { CozyCornerSection } from '../../components/home/CozyCornerSection';

const MORNING_TIMELINE = [
  {
    time: '4:00 AM',
    title: 'Stone Deck & Cultured Butter',
    desc: 'Our bakers fold chilled French cultured butter into 27 delicate layers while Pinewood Lane sleeps.',
  },
  {
    time: '6:15 AM',
    title: 'Cardamom & Molasses Steep',
    desc: 'Whole green cardamom pods, Ceylon cinnamon quills, and fresh ginger root simmer into house latte syrups.',
  },
  {
    time: '8:00 AM',
    title: 'First Warm Tray Out',
    desc: 'Vanilla-bean glazed cinnamon rolls and berry danishes hit the counter right as the fairy lights flicker on.',
  },
  {
    time: '5:30 PM',
    title: 'Candlelight Window Hours',
    desc: 'Brass lamps glow warm against the evening chill as steaming cocoa mugs and storybooks fill the window nook.',
  },
];

export function StoryPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-surface-container pt-section pb-section-lg overflow-hidden">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs">
              <StoryStarOutlineSvg className="w-5 h-5 text-primary" />
              <span className="font-label text-label-md uppercase tracking-widest text-secondary">
                Our Story
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Born from a love for slow December mornings.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              The Little Winter Bakehouse began as a tiny corner oven with pink-striped awnings, a brass espresso machine, and a handwritten chalkboard menu—built to feel like opening a beloved Christmas picture book.
            </p>
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <CandyCaneSvg className="w-6 h-6 text-primary shrink-0" />
              <span className="font-script text-script-lg text-secondary">
                Baked with patience &amp; fairy lights since 2021
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-surface-container-low rounded-lg border-2 border-dashed border-outline p-gutter-md">
              <img
                src="/images/story_baker_hands.jpg"
                alt="Baker hands folding laminated pastry dough on a flour-dusted wooden table"
                className="w-full aspect-[4/3] object-cover rounded-md"
              />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0">
          <WavyIcingDivider />
        </div>
      </section>

      {/* Daily Baking Timeline */}
      <section className="py-section bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="text-center max-w-2xl mx-auto mb-gutter-xl">
            <span className="font-script text-script-lg text-secondary block">
              A day inside No. 14
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
              Our Winter Baking Rhythm
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {MORNING_TIMELINE.map((step, idx) => (
              <article
                key={step.time}
                className={`${
                  idx % 2 === 0 ? 'bg-surface-container-low' : 'bg-surface-container'
                } rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm`}
              >
                <span className="px-gutter-sm py-0.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm w-fit tabular-nums">
                  {step.time}
                </span>
                <h3 className="font-title text-title-lg text-on-surface">{step.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {step.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CozyCornerSection />

      {/* Craft Pillars & CTA */}
      <section className="py-section bg-surface">
        <div className="max-w-5xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-md">
          <span className="font-script text-script-lg text-secondary">
            Come share a warm pot of tea
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
            Taste today’s morning batch.
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs">
            <Link
              to="/menu"
              className="px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors"
            >
              Explore Our Menu
            </Link>
            <Link
              to="/reservations"
              className="px-gutter-lg py-gutter-sm rounded-full bg-surface-container-low border border-secondary text-on-surface hover:bg-surface-container font-label text-label-lg transition-colors"
            >
              Reserve a Window Nook
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
