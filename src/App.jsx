import React, { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { CafeProvider } from './context/CafeContext';
import { CartProvider } from './context/CartContext';
import { PublicLayout } from './layouts/PublicLayout';
import { HomePage } from './pages/public/HomePage';
import { MenuPage } from './pages/public/MenuPage';
import { ProductDetailsPage } from './pages/public/ProductDetailsPage';
import { StoryPage } from './pages/public/StoryPage';
import { GalleryPage } from './pages/public/GalleryPage';
import { ReservationsPage } from './pages/public/ReservationsPage';
import { VisitUsPage } from './pages/public/VisitUsPage';
import { GiftBoxesPage } from './pages/public/GiftBoxesPage';
import { ContactPage } from './pages/public/ContactPage';
import { CartPage } from './pages/ordering/CartPage';
import { CheckoutPage } from './pages/ordering/CheckoutPage';
import { PaymentStatusPage } from './pages/ordering/PaymentStatusPage';
import { OrderConfirmationPage } from './pages/ordering/OrderConfirmationPage';
import { OrderTrackingPage } from './pages/ordering/OrderTrackingPage';
import { RibbonBoxIllustration } from './components/illustrations/StitchIllustrations';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <section className="py-section-lg bg-surface">
      <div className="max-w-2xl mx-auto px-gutter-lg text-center">
        <div className="bg-surface-container-low rounded-lg border-2 border-dashed border-outline p-gutter-xl flex flex-col items-center gap-gutter-md">
          <RibbonBoxIllustration className="w-24 h-20 text-secondary" />
          <span className="px-gutter-md py-gutter-xs rounded-full bg-tertiary text-on-tertiary font-label text-label-sm uppercase tracking-wider">
            404
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
            Page Not Found
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
            We couldn’t find that corner of the bakehouse. Let’s head back to the warm front counter.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-state-change"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Homepage</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CafeProvider>
        <CartProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/menu" element={<MenuPage />} />
                <Route path="/menu/:category" element={<MenuPage />} />
                <Route path="/product/:slug" element={<ProductDetailsPage />} />
                <Route path="/story" element={<StoryPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/reservations" element={<ReservationsPage />} />
                <Route path="/visit" element={<VisitUsPage />} />
                <Route path="/gift-boxes" element={<GiftBoxesPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/payment-status" element={<PaymentStatusPage />} />
                <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
                <Route path="/track" element={<OrderTrackingPage />} />
                <Route path="/track/:orderId" element={<OrderTrackingPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </CafeProvider>
    </MotionConfig>
  );
}

export default App;
