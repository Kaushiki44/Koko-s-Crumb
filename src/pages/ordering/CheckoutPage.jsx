import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Smartphone, Store, Truck, Utensils } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/formatCurrency';
import { RibbonBoxIllustration } from '../../components/illustrations/StitchIllustrations';

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items, giftNote, subtotal, packaging, tax, total } = useCart();

  const [fulfillment, setFulfillment] = useState('pickup');
  const [tableNumber, setTableNumber] = useState('04');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [simulateOutcome, setSimulateOutcome] = useState('success');
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
  });
  const [errors, setErrors] = useState({});

  if (items.length === 0) {
    return (
      <section className="py-section-lg bg-surface">
        <div className="max-w-xl mx-auto px-gutter-lg text-center">
          <div className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-xl flex flex-col items-center gap-gutter-md">
            <RibbonBoxIllustration />
            <h1 className="font-headline text-headline-md text-on-surface">
              Your winter bag is empty
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Add a warm drink or pastry before heading to checkout.
            </p>
            <Link
              to="/menu"
              className="px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors"
            >
              Browse Our Menu
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const effectiveTable = fulfillment === 'dine-in' ? tableNumber : null;

  const validate = () => {
    const nextErrors = {};
    if (!customer.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!customer.phone.trim() || customer.phone.trim().length < 8) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!customer.email.trim() || !customer.email.includes('@')) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (fulfillment === 'delivery' && !customer.address.trim()) {
      nextErrors.address = 'Please provide your Bandra West delivery address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    navigate('/payment-status', {
      state: {
        simulateOutcome,
        orderPayload: {
          customerName: customer.name.trim(),
          phone: customer.phone.trim(),
          email: customer.email.trim(),
          deliveryAddress: fulfillment === 'delivery' ? customer.address.trim() : null,
          orderType: fulfillment,
          tableNumber: effectiveTable,
          paymentMethod,
          giftNote,
          items: items.map((i) => ({
            name: i.name,
            quantity: i.quantity,
            unitPrice: i.unitPrice,
            customizationText: i.customizationText,
          })),
          subtotal,
          packaging,
          tax,
          total,
        },
      },
    });
  };

  return (
    <section className="py-section bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="border-b border-dashed border-outline pb-gutter-lg">
          <Link
            to="/cart"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-secondary hover:text-primary mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Your Winter Bag</span>
          </Link>
          <span className="font-script text-script-lg text-secondary block">
            Almost ready from the oven
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
            Checkout
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
        >
          {/* Left Form */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            {/* Step 1: Order Mode */}
            <div className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
              <div>
                <span className="font-label text-label-sm uppercase tracking-widest text-secondary block">
                  Step 1 · How should we serve this?
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Dine-In, Pickup, or Delivery
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setFulfillment('pickup')}
                  className={`p-gutter-md rounded-md border text-left flex flex-col gap-1 transition-colors ${
                    fulfillment === 'pickup'
                      ? 'border-2 border-primary bg-surface-container'
                      : 'border-outline-variant bg-surface hover:border-secondary'
                  }`}
                >
                  <Store className="w-5 h-5 text-secondary" />
                  <span className="font-title text-title-md text-on-surface">Counter Pickup</span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Ready in ~15 mins
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillment('dine-in')}
                  className={`p-gutter-md rounded-md border text-left flex flex-col gap-1 transition-colors ${
                    fulfillment === 'dine-in'
                      ? 'border-2 border-primary bg-surface-container'
                      : 'border-outline-variant bg-surface hover:border-secondary'
                  }`}
                >
                  <Utensils className="w-5 h-5 text-secondary" />
                  <span className="font-title text-title-md text-on-surface">Dine-In</span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Served to your table
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillment('delivery')}
                  className={`p-gutter-md rounded-md border text-left flex flex-col gap-1 transition-colors ${
                    fulfillment === 'delivery'
                      ? 'border-2 border-primary bg-surface-container'
                      : 'border-outline-variant bg-surface hover:border-secondary'
                  }`}
                >
                  <Truck className="w-5 h-5 text-secondary" />
                  <span className="font-title text-title-md text-on-surface">Local Delivery</span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Bandra West · 30 mins
                  </span>
                </button>
              </div>

              {fulfillment === 'dine-in' && (
                <label className="flex flex-col gap-gutter-xs max-w-xs">
                  <span className="font-label text-label-md text-on-surface">Table Number</span>
                  <select
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface font-body text-body-md"
                  >
                    {['01', '02', '03', '04', '05', '06', '07', '08'].map((n) => (
                      <option key={n} value={n}>
                        Table {n}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              {fulfillment === 'delivery' && (
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">
                    Delivery Address (Bandra West)
                  </span>
                  <input
                    type="text"
                    value={customer.address}
                    onChange={(e) => setCustomer((c) => ({ ...c, address: e.target.value }))}
                    placeholder="Apt 4B, Pali Hill Residences, Bandra West"
                    className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface font-body text-body-md"
                  />
                  {errors.address && (
                    <span className="font-body text-body-sm text-error">{errors.address}</span>
                  )}
                </label>
              )}
            </div>

            {/* Step 2: Customer Details */}
            <div className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
              <div>
                <span className="font-label text-label-sm uppercase tracking-widest text-secondary block">
                  Step 2 · Guest Details
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Who is this order for?
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Full Name</span>
                  <input
                    type="text"
                    value={customer.name}
                    onChange={(e) => setCustomer((c) => ({ ...c, name: e.target.value }))}
                    placeholder="Ananya Sharma"
                    className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface font-body text-body-md"
                  />
                  {errors.name && (
                    <span className="font-body text-body-sm text-error">{errors.name}</span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Phone Number</span>
                  <input
                    type="tel"
                    value={customer.phone}
                    onChange={(e) => setCustomer((c) => ({ ...c, phone: e.target.value }))}
                    placeholder="+91 98201 44210"
                    className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface font-body text-body-md tabular-nums"
                  />
                  {errors.phone && (
                    <span className="font-body text-body-sm text-error">{errors.phone}</span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Email Address</span>
                <input
                  type="email"
                  value={customer.email}
                  onChange={(e) => setCustomer((c) => ({ ...c, email: e.target.value }))}
                  placeholder="ananya@wintermail.in"
                  className="w-full rounded-md bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-on-surface font-body text-body-md"
                />
                {errors.email && (
                  <span className="font-body text-body-sm text-error">{errors.email}</span>
                )}
              </label>
            </div>

            {/* Step 3: Payment Method */}
            <div className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
              <div>
                <span className="font-label text-label-sm uppercase tracking-widest text-secondary block">
                  Step 3 · Payment Method (Mock)
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Choose How to Pay
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                {[
                  { id: 'UPI', label: 'UPI Apps', sub: 'GPay · PhonePe · Paytm', icon: Smartphone },
                  { id: 'Card', label: 'Credit / Debit', sub: 'Visa · Mastercard · RuPay', icon: CreditCard },
                  { id: 'Counter', label: 'Pay at Counter', sub: 'Cash or card on arrival', icon: Store },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`p-gutter-md rounded-md border text-left flex flex-col gap-1 transition-colors ${
                        active
                          ? 'border-2 border-primary bg-surface-container'
                          : 'border-outline-variant bg-surface hover:border-secondary'
                      }`}
                    >
                      <Icon className="w-5 h-5 text-secondary" />
                      <span className="font-title text-title-md text-on-surface">{opt.label}</span>
                      <span className="font-body text-body-sm text-on-surface-variant">{opt.sub}</span>
                    </button>
                  );
                })}
              </div>

              <div className="bg-surface rounded-md border border-dashed border-outline p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
                  Mock Gateway Test Mode:
                </span>
                <div className="flex items-center gap-gutter-xs">
                  <button
                    type="button"
                    onClick={() => setSimulateOutcome('success')}
                    className={`px-gutter-md py-1 rounded-full font-label text-label-sm transition-colors ${
                      simulateOutcome === 'success'
                        ? 'bg-tertiary text-on-tertiary'
                        : 'bg-surface-container-low border border-outline-variant text-on-surface'
                    }`}
                  >
                    Simulate Success
                  </button>
                  <button
                    type="button"
                    onClick={() => setSimulateOutcome('failed')}
                    className={`px-gutter-md py-1 rounded-full font-label text-label-sm transition-colors ${
                      simulateOutcome === 'failed'
                        ? 'bg-error text-on-error'
                        : 'bg-surface-container-low border border-outline-variant text-on-surface'
                    }`}
                  >
                    Simulate Failure
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Summary */}
          <aside className="lg:col-span-5 bg-surface-container rounded-lg border border-outline-variant p-gutter-xl flex flex-col gap-gutter-lg">
            <div>
              <span className="font-script text-script-md text-secondary block">
                {effectiveTable ? `Table ${effectiveTable}` : 'Freshly baked for you'}
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">Order Summary</h2>
            </div>

            <ul className="divide-y divide-dashed divide-outline">
              {items.map((item) => (
                <li key={item.cartItemId} className="py-gutter-sm flex justify-between gap-gutter-md">
                  <div>
                    <p className="font-title text-title-md text-on-surface">
                      {item.quantity} × {item.name}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {item.customizationText}
                    </p>
                  </div>
                  <span className="font-title text-title-md text-on-surface tabular-nums shrink-0">
                    {formatINR(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            {giftNote && (
              <p className="font-script text-script-md text-secondary bg-surface-container-low rounded-md border border-outline-variant px-gutter-md py-gutter-xs">
                Note: “{giftNote}”
              </p>
            )}

            <dl className="divide-y divide-dashed divide-outline border-t border-dashed border-outline">
              <div className="py-gutter-sm flex justify-between">
                <dt className="font-body text-body-md text-on-surface-variant">Subtotal</dt>
                <dd className="font-title text-title-md text-on-surface tabular-nums">
                  {formatINR(subtotal)}
                </dd>
              </div>
              <div className="py-gutter-sm flex justify-between">
                <dt className="font-body text-body-md text-on-surface-variant">Packaging</dt>
                <dd className="font-title text-title-md text-on-surface tabular-nums">
                  {formatINR(packaging)}
                </dd>
              </div>
              <div className="py-gutter-sm flex justify-between">
                <dt className="font-body text-body-md text-on-surface-variant">GST (5%)</dt>
                <dd className="font-title text-title-md text-on-surface tabular-nums">
                  {formatINR(tax)}
                </dd>
              </div>
              <div className="pt-gutter-md flex justify-between items-baseline">
                <dt className="font-headline text-headline-sm text-on-surface">Total Payable</dt>
                <dd className="font-headline text-headline-md text-secondary tabular-nums">
                  {formatINR(total)}
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              className="w-full py-gutter-md px-gutter-lg rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors"
            >
              Pay {formatINR(total)} &amp; Place Order
            </button>
          </aside>
        </form>
      </div>
    </section>
  );
}
