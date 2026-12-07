import { lazy, Suspense, useEffect, useRef } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Dialog } from './components/Dialog';
import { BrandLogo } from './components/BrandLogo';
import { FeedbackProvider, NotFound } from './components/SiteLayout';
import { AuthPage, authTitle } from './pages/AuthPage';
import { isAuthRoute } from './lib/auth-routes';

const HomePage = lazy(() =>
  import('./pages/DiscoveryPages').then((module) => ({ default: module.HomePage })),
);
const EventListPage = lazy(() =>
  import('./pages/DiscoveryPages').then((module) => ({ default: module.EventListPage })),
);
const EventDetailPage = lazy(() =>
  import('./pages/DiscoveryPages').then((module) => ({ default: module.EventDetailPage })),
);
const BookingPage = lazy(() =>
  import('./pages/BookingPage').then((module) => ({ default: module.BookingPage })),
);
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((module) => ({ default: module.CheckoutPage })),
);
const AccountPage = lazy(() =>
  import('./pages/AccountPage').then((module) => ({ default: module.AccountPage })),
);
const InformationPage = lazy(() =>
  import('./pages/InformationPage').then((module) => ({ default: module.InformationPage })),
);

export function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const auth = isAuthRoute(location.pathname);
  const background = useRef(auth ? null : location);
  const trigger = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!auth) background.current = location;
    else document.title = `${authTitle(location.pathname)} | Vybee`;
  }, [location, auth]);
  useEffect(() => {
    if (!auth) return;
    const scrollY = window.scrollY;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
      window.scrollTo(0, scrollY);
    };
  }, [auth]);
  const close = () => {
    if (background.current) navigate(-1);
    else navigate('/', { replace: true });
  };
  return (
    <FeedbackProvider>
      <div
        className="contents"
        inert={auth || undefined}
        aria-hidden={auth || undefined}
        onClickCapture={(event) => {
          if (!auth && event.target instanceof Element)
            trigger.current = event.target.closest<HTMLElement>('a, button');
        }}
      >
        <Suspense
          fallback={
            <div className="loading" role="status" aria-label="Loading Vybee">
              <div className="brand">
                <BrandLogo />
              </div>
              <p>Loading page…</p>
            </div>
          }
        >
          <Routes location={auth ? background.current || '/' : location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/events" element={<EventListPage />} />
            <Route path="/events/:slug" element={<EventDetailPage />} />
            <Route path="/booking/:slug/sections" element={<BookingPage />} />
            <Route path="/booking/:slug/seats" element={<BookingPage />} />
            {['locked-price', 'quantity', 'select-card', 'card', 'review', 'success'].map(
              (step) => (
                <Route key={step} path={`/checkout/${step}`} element={<CheckoutPage />} />
              ),
            )}
            {[
              'personal-info',
              'tickets',
              'tickets/purchased',
              'payment-methods',
              'notifications',
              'settings',
            ].map((page) => (
              <Route key={page} path={`/account/${page}`} element={<AccountPage key={page} />} />
            ))}
            <Route path="/about" element={<InformationPage />} />
            <Route path="/terms" element={<InformationPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
      {auth && (
        <Dialog
          title={authTitle(location.pathname)}
          className="local-dialog auth-dialog"
          close={close}
          returnFocus={trigger.current}
        >
          <AuthPage key={location.pathname} />
          <p className="auth-demo">Account details stay in this browser session.</p>
        </Dialog>
      )}
    </FeedbackProvider>
  );
}
