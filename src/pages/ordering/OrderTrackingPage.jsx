import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Check, Clock, Search } from 'lucide-react';
import { ORDER_STATUSES, useCafe } from '../../context/CafeContext';
import { formatINR } from '../../utils/formatCurrency';

export function OrderTrackingPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { orders } = useCafe();
  const [lookupId, setLookupId] = useState(orderId || '');

  const currentOrder =
    orders.find((o) => o.id.toLowerCase() === (orderId || '').toLowerCase()) || orders[0];

  const activeStepIdx = currentOrder
    ? Math.max(0, ORDER_STATUSES.indexOf(currentOrder.status))
    : 0;

  const handleSearch = (e) => {
    e.preventDefault();
    if (!lookupId.trim()) return;
    navigate(`/track/${lookupId.trim().toUpperCase()}`);
  };

  return (
    <section className="py-section bg-surface">
      <div className="max-w-4xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-xs">
          <span className="font-script text-script-lg text-secondary">
            From our warm oven to your hands
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
            Track Your Order
          </h1>
        </div>

        {/* Lookup Bar */}
        <div className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-gutter-sm">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input
                type="text"
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
                placeholder="Enter order number (e.g. LWB-2612)"
                className="w-full pl-10 pr-gutter-md py-gutter-xs rounded-full bg-surface border border-outline-variant text-on-surface font-body text-body-sm"
              />
            </div>
            <button
              type="submit"
              className="px-gutter-lg py-gutter-xs rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-md transition-colors"
            >
              Find Order
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface-variant">Recent:</span>
            {orders.slice(0, 4).map((o) => (
              <Link
                key={o.id}
                to={`/track/${o.id}`}
                className={`px-gutter-sm py-0.5 rounded-full font-label text-label-sm border transition-colors tabular-nums ${
                  currentOrder?.id === o.id
                    ? 'bg-secondary text-on-secondary border-secondary'
                    : 'bg-surface border-outline-variant text-on-surface hover:border-secondary'
                }`}
              >
                #{o.id}
              </Link>
            ))}
          </div>
        </div>

        {currentOrder && (
          <div className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-xl flex flex-col gap-gutter-xl">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-dashed border-outline">
              <div>
                <span className="font-label text-label-sm uppercase tracking-widest text-secondary block">
                  Order #{currentOrder.id} ·{' '}
                  {currentOrder.tableNumber
                    ? `Dine-In Table ${currentOrder.tableNumber}`
                    : currentOrder.orderType}
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Status: {currentOrder.status}
                </h2>
              </div>
              <div className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline-variant font-label text-label-md text-on-surface tabular-nums">
                <Clock className="w-4 h-4 text-secondary" />
                <span>
                  {currentOrder.status === 'Completed'
                    ? 'Served & Completed'
                    : `Est. ${currentOrder.etaMinutes || 10} mins`}
                </span>
              </div>
            </div>

            {/* 5-Stage Progression */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-gutter-sm">
              {ORDER_STATUSES.map((stage, idx) => {
                const done = idx <= activeStepIdx;
                const isCurrent = idx === activeStepIdx;
                return (
                  <div
                    key={stage}
                    className={`p-gutter-md rounded-md border flex sm:flex-col items-center sm:text-center gap-gutter-sm transition-colors ${
                      isCurrent
                        ? 'bg-surface-container border-2 border-primary'
                        : done
                        ? 'bg-tertiary/25 border-tertiary'
                        : 'bg-surface border-outline-variant opacity-65'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-label text-label-sm ${
                        done
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-surface-container-low border border-outline-variant text-on-surface-variant'
                      }`}
                    >
                      {done ? <Check className="w-4 h-4" /> : idx + 1}
                    </span>
                    <span className="font-label text-label-md text-on-surface">{stage}</span>
                  </div>
                );
              })}
            </div>

            {/* Order Items */}
            <div className="pt-gutter-md border-t border-dashed border-outline flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-lg text-on-surface">Items in this Order</h3>
              <ul className="divide-y divide-dashed divide-outline-variant">
                {currentOrder.items.map((item, idx) => (
                  <li key={idx} className="py-gutter-xs flex justify-between gap-gutter-md">
                    <div>
                      <span className="font-title text-title-md text-on-surface">
                        {item.quantity} × {item.name}
                      </span>
                      {item.customizationText && (
                        <span className="block font-body text-body-sm text-on-surface-variant">
                          {item.customizationText}
                        </span>
                      )}
                    </div>
                    <span className="font-title text-title-md text-on-surface tabular-nums">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-gutter-sm border-t border-dashed border-outline flex justify-between items-baseline">
                <span className="font-title text-title-md text-on-surface">Order Total</span>
                <span className="font-headline text-headline-sm text-secondary tabular-nums">
                  {formatINR(currentOrder.total)}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
