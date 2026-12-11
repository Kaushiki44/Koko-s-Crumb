import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CAFE_INFO } from '../../data/siteData';
import { WavyIcingDivider } from '../../components/illustrations/StitchIllustrations';

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Festive Gift Boxes & Bulk Orders',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', topic: 'Festive Gift Boxes & Bulk Orders', message: '' });
  };

  return (
    <div>
      <section className="relative bg-surface-container pt-section pb-section-lg overflow-hidden">
        <div className="max-w-4xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
          <span className="font-script text-script-lg text-secondary">
            Write a little note to our bakers
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
            Contact Us
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            Planning a cozy Christmas dinner hamper order, a private winter brunch, or have a dietary question? We read every note from our neighbours.
          </p>
        </div>
        <div className="absolute bottom-0 inset-x-0">
          <WavyIcingDivider />
        </div>
      </section>

      <section className="py-section bg-surface">
        <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 bg-surface-container rounded-lg border border-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
            <span className="font-script text-script-md text-secondary">Direct Counter Line</span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Reach 14 Pinewood Lane
            </h2>
            <div className="flex flex-col gap-gutter-md pt-gutter-xs text-on-surface-variant">
              <div className="flex items-start gap-gutter-sm">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-title text-title-md text-on-surface">{CAFE_INFO.addressLine1}</p>
                  <p className="font-body text-body-sm">{CAFE_INFO.addressLine2}</p>
                </div>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <span className="font-body text-body-md tabular-nums">{CAFE_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <span className="font-body text-body-md">{CAFE_INFO.email}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface-container-low rounded-lg border border-outline-variant p-gutter-xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Your Name</span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Ananya Sharma"
                    className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface font-body text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Email Address</span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="ananya@wintermail.in"
                    className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface font-body text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Topic</span>
                <select
                  value={form.topic}
                  onChange={(e) => setForm((f) => ({ ...f, topic: e.target.value }))}
                  className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface font-body text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary"
                >
                  <option>Festive Gift Boxes &amp; Bulk Orders</option>
                  <option>Private Winter Brunch / Events</option>
                  <option>Allergens &amp; Dietary Questions</option>
                  <option>General Neighbourhood Hello</option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Message</span>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell us what we can bake for you..."
                  className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface font-body text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors w-fit"
              >
                <Send className="w-4 h-4" />
                <span>Send Note to the Bakehouse</span>
              </button>

              {sent && (
                <div
                  role="status"
                  className="bg-surface-container rounded-md border border-dashed border-secondary px-gutter-md py-gutter-sm flex items-center gap-gutter-xs text-secondary font-body text-body-sm"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Thank you! Our counter team will reply within a few hours.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
