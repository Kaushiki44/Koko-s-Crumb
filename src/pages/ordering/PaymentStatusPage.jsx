import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, RefreshCw } from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/formatCurrency';

export function PaymentStatusPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { placeOrder } = useCafe();
  const { clearCart } = useCart();

  const state = location.state;
  const [status, setStatus] = useState('processing');
  const [createdOrderId, setCreatedOrderId] = useState(null);
  const processedRef = useRef(false);

  useEffect(() => {
    if (!state?.orderPayload) {
      navigate('/cart', { replace: true });
      return;
    }

    const timer = setTimeout(() => {
      if (processedRef.current) return;
      processedRef.current = true;

      if (state.simulateOutcome === 'failed') {
        setStatus('failed');
      } else {
        const order = placeOrder({
          ...state.orderPayload,
          paymentStatus: state.orderPayload.paymentMethod === 'Counter' ? 'Pay at Counter' : 'Paid',
        });
        clearCart();
        setCreatedOrderId(order.id);
        setStatus('success');
      }
    }, 900);

    return () => clearTimeout(timer);
  }, [state, navigate, placeOrder, clearCart]);

  if (!state?.orderPayload) return null;

  return (
    <section className="py-section-lg bg-surface">
      <div className="max-w-lg mx-auto px-gutter-lg">
        <div className="bg-surface-container-low rounded-lg border-2 border-dashed border-outline p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          {status === 'processing' && (
            <>
              <span className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-secondary">
                <Loader2 className="w-8 h-8 animate-spin" />
              </span>
              <span className="font-script text-script-lg text-secondary">
                Connecting with the counter...
              </span>
              <h1 className="font-headline text-headline-md text-on-surface">
                Confirming your payment
              </h1>
              <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                Authorizing {formatINR(state.orderPayload.total)} via {state.orderPayload.paymentMethod}.
              </p>
            </>
          )}

          {status === 'success' && (
            <>
              <span className="w-16 h-16 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </span>
              <span className="font-script text-script-lg text-secondary">
                Payment received with thanks!
              </span>
              <h1 className="font-headline text-headline-md text-on-surface">
                Order #{createdOrderId} Confirmed
              </h1>
              <p className="font-body text-body-md text-on-surface-variant">
                Our bakers have received your ticket and are warming up the espresso machine.
              </p>
              <button
                type="button"
                onClick={() => navigate(`/order-confirmation/${createdOrderId}`)}
                className="px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors"
              >
                View Confirmation Ticket
              </button>
            </>
          )}

          {status === 'failed' && (
            <>
              <span className="w-16 h-16 rounded-full bg-error/15 text-error flex items-center justify-center">
                <AlertCircle className="w-8 h-8" />
              </span>
              <span className="font-script text-script-lg text-error">
                Oh dear, that didn’t go through!
              </span>
              <h1 className="font-headline text-headline-md text-on-surface">
                Mock Payment Declined
              </h1>
              <p className="font-body text-body-md text-on-surface-variant">
                Your simulated {state.orderPayload.paymentMethod} transaction was declined in test mode. Your winter bag items are still safely saved.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => {
                    processedRef.current = false;
                    setStatus('processing');
                    setTimeout(() => {
                      const order = placeOrder({
                        ...state.orderPayload,
                        paymentStatus: 'Paid',
                      });
                      clearCart();
                      setCreatedOrderId(order.id);
                      setStatus('success');
                    }, 800);
                  }}
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Retry Payment (Succeed)</span>
                </button>
                <Link
                  to="/checkout"
                  className="px-gutter-lg py-gutter-sm rounded-full bg-surface border border-outline-variant text-on-surface hover:border-secondary font-label text-label-md transition-colors"
                >
                  Back to Checkout
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
