import React, { useState } from 'react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="py-section bg-surface-container-high border-t border-outline-variant">
      <div className="max-w-3xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-md">
        <span className="font-script text-script-lg text-secondary">
          Sealed with a cranberry stamp
        </span>
        <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
          Letters from our little bakery
        </h2>
        <p className="font-body text-body-md text-on-surface-variant max-w-prose">
          Receive our weekly bake schedule, early access to Christmas gift boxes, and cozy winter recipes.
        </p>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md flex flex-col sm:flex-row gap-gutter-sm pt-gutter-xs"
        >
          <label className="flex-1 relative flex items-center">
            <span className="sr-only text-on-surface">Email address</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@wintermail.in"
              inputMode="email"
              className="w-full px-gutter-md py-gutter-sm rounded-full bg-surface-container-low border border-outline-variant text-on-surface placeholder:text-on-surface-variant font-body text-body-sm focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none"
            />
          </label>
          <button
            type="submit"
            className="px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-state-change shrink-0"
          >
            Subscribe
          </button>
        </form>

        {subscribed && (
          <p className="font-script text-script-lg text-secondary" role="status">
            Thank you! Your winter letter is on its way.
          </p>
        )}
      </div>
    </section>
  );
}
