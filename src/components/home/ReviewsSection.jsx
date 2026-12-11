import React from 'react';
import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../../data/siteData';

export function ReviewsSection() {
  return (
    <section className="py-section bg-surface-container border-y border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="text-center max-w-2xl mx-auto mb-gutter-xl flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase tracking-widest text-secondary">
            Neighbourhood Love
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
            Notes from Our Regulars
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-surface-container-low rounded-md border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-xs text-primary" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-primary text-primary"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {review.quote}
                </p>
              </div>
              <span className="font-script text-script-md text-secondary">{review.author}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
