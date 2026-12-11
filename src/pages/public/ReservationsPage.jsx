import React, { useState } from 'react';
import {
  Armchair,
  CalendarCheck,
  Clock,
  Coffee,
  Croissant,
  LampFloor,
  Trees,
} from 'lucide-react';
import { GUEST_COUNTS, SEATING_AREAS, TIME_SLOTS } from '../../data/siteData';
import { useCafe } from '../../context/CafeContext';
import { WavyIcingDivider } from '../../components/illustrations/StitchIllustrations';

const SEAT_ICONS = {
  window: LampFloor,
  chair: Armchair,
  deck: Trees,
};

export function ReservationsPage() {
  const { addReservation } = useCafe();

  const [selectedSeat, setSelectedSeat] = useState('Window Nook');
  const [date, setDate] = useState('2026-12-20');
  const [selectedGuests, setSelectedGuests] = useState('2 Guests');
  const [selectedTime, setSelectedTime] = useState('6:30 PM');

  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestNotes, setGuestNotes] = useState('');

  const [errors, setErrors] = useState({});
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const validate = () => {
    const next = {};
    if (!date) next.date = 'Please pick a date for your visit.';
    if (!guestName.trim()) next.name = 'Please enter your full name.';
    if (!guestPhone.trim() || guestPhone.trim().length < 8) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!guestEmail.trim() || !guestEmail.includes('@')) {
      next.email = 'Please enter a valid email address.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const created = addReservation({
      seatingArea: selectedSeat,
      date,
      time: selectedTime,
      guests: selectedGuests,
      name: guestName.trim(),
      phone: guestPhone.trim(),
      email: guestEmail.trim(),
      notes: guestNotes.trim(),
    });
    setConfirmedBooking(created);
  };

  return (
    <div>
      {/* 1. STORYBOOK RESERVATIONS HEADER */}
      <section className="relative bg-surface-container pt-section pb-section-lg overflow-hidden">
        <div className="max-w-4xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
          <span className="font-script text-script-lg text-secondary">
            Save a warm corner by the window
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Reserve Your Winter Table
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-2xl">
            Book a fairy-lit window nook for morning croissants, an afternoon hot chocolate date, or a festive Christmas Eve gathering.
          </p>
        </div>

        <div className="absolute bottom-0 inset-x-0 leading-none pointer-events-none">
          <WavyIcingDivider />
        </div>
      </section>

      {/* 2. RESERVATION FORM & SEATING PREVIEW */}
      <section className="py-section bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Booking Form */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-xl flex flex-col gap-gutter-xl"
            >
              {/* Step 1: Seating Area */}
              <div className="flex flex-col gap-gutter-sm">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-secondary block">
                    Step 1 · Choose Your Spot
                  </span>
                  <h2 className="font-headline text-headline-sm text-on-surface">
                    Preferred Seating
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                  {SEATING_AREAS.map((area) => {
                    const Icon = SEAT_ICONS[area.icon] || LampFloor;
                    const active = selectedSeat === area.id;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => setSelectedSeat(area.id)}
                        className={`text-left p-gutter-md rounded-md flex flex-col gap-1 transition-colors ${
                          active
                            ? 'border-2 border-primary bg-surface-container'
                            : 'border border-outline-variant bg-surface hover:border-secondary'
                        }`}
                      >
                        <Icon className="w-5 h-5 text-secondary" aria-hidden="true" />
                        <span className="font-title text-title-md text-on-surface">{area.title}</span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {area.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Date & Party Size */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="res-date" className="font-label text-label-md text-on-surface">
                    Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    min="2026-12-10"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface font-body text-body-md tabular-nums focus:border-secondary focus:ring-1 focus:ring-secondary"
                  />
                  {errors.date && (
                    <span className="font-body text-body-sm text-error">{errors.date}</span>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Party Size</span>
                  <div className="flex items-center gap-gutter-xs">
                    {GUEST_COUNTS.map((g) => {
                      const active = selectedGuests === g.value;
                      return (
                        <button
                          key={g.value}
                          type="button"
                          onClick={() => setSelectedGuests(g.value)}
                          className={`flex-1 py-gutter-sm rounded-full font-label text-label-md transition-colors tabular-nums ${
                            active
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface border border-outline-variant text-on-surface hover:border-secondary'
                          }`}
                        >
                          {g.short}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Step 3: Time Slots */}
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  Available Time Slots
                </span>
                <div className="flex flex-wrap items-center gap-gutter-xs">
                  {TIME_SLOTS.map((slot) => {
                    if (!slot.available) {
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          disabled
                          className="px-gutter-md py-gutter-xs rounded-full bg-surface-container-high text-on-surface border border-outline-variant font-label text-label-md tabular-nums cursor-not-allowed"
                        >
                          {slot.label || slot.time}
                        </button>
                      );
                    }
                    const active = selectedTime === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedTime(slot.time)}
                        className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md tabular-nums transition-colors ${
                          active
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface border border-outline-variant text-on-surface hover:border-secondary'
                        }`}
                      >
                        {slot.time}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Guest Details */}
              <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-dashed border-outline">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-secondary block">
                    Step 2 · Guest Details
                  </span>
                  <h2 className="font-headline text-headline-sm text-on-surface">
                    Who is visiting?
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="guest-name" className="font-label text-label-md text-on-surface">
                      Full Name
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Ananya Sharma"
                      className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface placeholder:text-on-surface-variant font-body text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary"
                    />
                    {errors.name && (
                      <span className="font-body text-body-sm text-error">{errors.name}</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="guest-phone" className="font-label text-label-md text-on-surface">
                      Phone Number
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+91 98201 44210"
                      className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface placeholder:text-on-surface-variant font-body text-body-md tabular-nums focus:border-secondary focus:ring-1 focus:ring-secondary"
                    />
                    {errors.phone && (
                      <span className="font-body text-body-sm text-error">{errors.phone}</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="guest-email" className="font-label text-label-md text-on-surface">
                    Email Address
                  </label>
                  <input
                    id="guest-email"
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="ananya@example.in"
                    className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface placeholder:text-on-surface-variant font-body text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary"
                  />
                  {errors.email && (
                    <span className="font-body text-body-sm text-error">{errors.email}</span>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="guest-notes" className="font-label text-label-md text-on-surface">
                    Special Requests or Occasion (Optional)
                  </label>
                  <textarea
                    id="guest-notes"
                    rows={2}
                    value={guestNotes}
                    onChange={(e) => setGuestNotes(e.target.value)}
                    placeholder="Celebrating a Christmas get-together, high chair needed, or surprise pastry candle..."
                    className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface placeholder:text-on-surface-variant font-body text-body-sm focus:border-secondary focus:ring-1 focus:ring-secondary"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-state-change"
              >
                <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                <span>Confirm Table Reservation</span>
              </button>
            </form>

            {/* Inline Confirmation Ticket */}
            {confirmedBooking && (
              <div
                role="status"
                className="bg-surface-container rounded-lg border-2 border-dashed border-secondary p-gutter-xl flex flex-col gap-gutter-sm"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="px-gutter-sm py-0.5 rounded-full bg-tertiary text-on-tertiary font-label text-label-sm uppercase">
                    Confirmed
                  </span>
                  <span className="font-label text-label-md text-secondary tabular-nums">
                    Ref #{confirmedBooking.id}
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Your winter table is saved!
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {confirmedBooking.seatingArea} · {confirmedBooking.guests} ·{' '}
                  {confirmedBooking.date} at {confirmedBooking.time}. We’ve sent your confirmation
                  ticket to {confirmedBooking.email}.
                </p>
              </div>
            )}
          </div>

          {/* Right: Cozy Preview, Live Summary & House Notes */}
          <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <figure className="bg-surface-container-low rounded-lg border-2 border-dashed border-outline p-gutter-md flex flex-col gap-gutter-sm">
              <div className="overflow-hidden rounded-md">
                <img
                  src="/images/cozy_window_seat.jpg"
                  alt="Warm window table with coffee and pastries looking out at winter fairy lights"
                  className="w-full h-64 object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-gutter-sm px-1">
                <span className="font-script text-script-md text-secondary">
                  Candlelight hours start at 5:30 PM
                </span>
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  14 Pinewood Lane
                </span>
              </figcaption>
            </figure>

            {/* Live Reservation Summary */}
            <div className="bg-surface-container rounded-lg border border-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
              <div>
                <span className="font-script text-script-md text-secondary block">
                  Your table at a glance
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Reservation Summary
                </h2>
              </div>

              <dl className="divide-y divide-dashed divide-outline">
                <div className="py-gutter-sm flex items-baseline justify-between gap-gutter-md">
                  <dt className="font-body text-body-md text-on-surface-variant">Seating Area</dt>
                  <dd className="font-title text-title-md text-on-surface">{selectedSeat}</dd>
                </div>
                <div className="py-gutter-sm flex items-baseline justify-between gap-gutter-md">
                  <dt className="font-body text-body-md text-on-surface-variant">Date</dt>
                  <dd className="font-title text-title-md text-on-surface tabular-nums">
                    {date || '2026-12-20'}
                  </dd>
                </div>
                <div className="py-gutter-sm flex items-baseline justify-between gap-gutter-md">
                  <dt className="font-body text-body-md text-on-surface-variant">Time</dt>
                  <dd className="font-title text-title-md text-secondary tabular-nums">
                    {selectedTime}
                  </dd>
                </div>
                <div className="py-gutter-sm flex items-baseline justify-between gap-gutter-md">
                  <dt className="font-body text-body-md text-on-surface-variant">Party Size</dt>
                  <dd className="font-title text-title-md text-on-surface tabular-nums">
                    {selectedGuests}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Good to Know */}
            <div className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-lg text-on-surface">Good to Know</h3>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-on-surface-variant">
                <li className="flex items-start gap-gutter-xs">
                  <Clock className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                  <span>We hold reserved tables for 15 minutes past your booking time.</span>
                </li>
                <li className="flex items-start gap-gutter-xs">
                  <Coffee className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                  <span>Complimentary spiced apple cider welcome for parties of 4 or more.</span>
                </li>
                <li className="flex items-start gap-gutter-xs">
                  <Croissant className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                  <span>Walk-ins are always welcome at our front pastry counter.</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
