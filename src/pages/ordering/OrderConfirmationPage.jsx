import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Clock, MapPin, Utensils } from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { formatINR } from '../../utils/formatCurrency';

export function OrderConfirmationPage() {
  const { orderId } = useParams();
  const { orders } = useCafe();
  const order = orders.find((o) => o.id === orderId) || orders[0];

  if (!order) return null;

  return (
    <section className="py-section bg-surface">
      <div className="max-w-2xl mx-auto px-gutter-lg">
        <div className="bg-surface-container-low rounded-lg border-2 border-dashed border-secondary p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-full bg-tertiary text-on-tertiary font-label text-label-sm uppercase">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Confirmed
            </span>
            <span className="font-label text-label-md text-secondary tabular-nums">
              Order #{order.id}
            </span>
          </div>

          <div>
            <span className="font-script text-script-lg text-secondary block">
              Thank you, {order.customerName}!
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
              Your Winter Order is In
            </h1>
          </div>

          <div className="bg-surface-container rounded-md border border-outline-variant p-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex items-start gap-gutter-xs">
              {order.tableNumber ? (
                <Utensils className="w-4 h-4 text-secondary shrink-0 mt-1" />
              ) : (
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-1" />
              )}
              <div>
                <span className="font-label text-label-sm uppercase text-secondary block">
                  {order.tableNumber ? 'Dine-In Table' : order.orderType}
                </span>
                <span className="font-title text-title-md text-on-surface">
                  {order.tableNumber
                    ? `Table ${order.tableNumber}`
                    : order.deliveryAddress || '14 Pinewood Lane Counter'}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-gutter-xs">
              <Clock className="w-4 h-4 text-secondary shrink-0 mt-1" />
              <div>
                <span className="font-label text-label-sm uppercase text-secondary block">
                  Estimated Prep
                </span>
                <span className="font-title text-title-md text-on-surface tabular-nums">
                  ~{order.etaMinutes || 12} mins
                </span>
              </div>
            </div>
          </div>

          <ul className="divide-y divide-dashed divide-outline border-y border-dashed border-outline">
            {order.items.map((item, idx) => (
              <li key={idx} className="py-gutter-sm flex justify-between gap-gutter-md">
                <div>
                  <p className="font-title text-title-md text-on-surface">
                    {item.quantity} × {item.name}
                  </p>
                  {item.customizationText && (
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {item.customizationText}
                    </p>
                  )}
                </div>
                <span className="font-title text-title-md text-on-surface tabular-nums shrink-0">
                  {formatINR(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex items-baseline justify-between">
            <span className="font-headline text-headline-sm text-on-surface">
              Total ({order.paymentMethod})
            </span>
            <span className="font-headline text-headline-md text-secondary tabular-nums">
              {formatINR(order.total)}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
            <Link
              to={`/track/${order.id}`}
              className="flex-1 text-center px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors"
            >
              Track Order Live
            </Link>
            <Link
              to="/menu"
              className="px-gutter-lg py-gutter-sm rounded-full bg-surface border border-outline-variant text-on-surface hover:border-secondary font-label text-label-md transition-colors"
            >
              Back to Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
