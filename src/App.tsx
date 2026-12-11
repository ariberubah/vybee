import { lazy, Suspense, useEffect, useRef } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Dialog } from './components/Dialog';
import { BrandLogo } from './components/BrandLogo';
import { FeedbackProvider, NotFound } from './components/SiteLayout';
import { authDialogHeight, authTitle, isAuthRoute } from './lib/auth-routes';

const loadAuth = () => import('./pages/AuthPage');
const AuthPage = lazy(() => loadAuth().then((module) => ({ default: module.AuthPage })));
const loadDiscovery = () => import('./pages/DiscoveryPages');
const loadBooking = () => import('./pages/BookingPage');
const loadCheckout = () => import('./pages/CheckoutPage');
const loadAccount = () => import('./pages/AccountPage');
const loadInformation = () => import('./pages/InformationPage');
const HomePage = lazy(() => loadDiscovery().then((module) => ({ default: module.HomePage })));
const EventListPage = lazy(() =>
  loadDiscovery().then((module) => ({ default: module.EventListPage })),
);
const EventDetailPage = lazy(() =>
  loadDiscovery().then((module) => ({ default: module.EventDetailPage })),
);
const BookingPage = lazy(() => loadBooking().then((module) => ({ default: module.BookingPage })));
const CheckoutPage = lazy(() =>
  loadCheckout().then((module) => ({ default: module.CheckoutPage })),
);
const AccountPage = lazy(() => loadAccount().then((module) => ({ default: module.AccountPage })));
const InformationPage = lazy(() =>
  loadInformation().then((module) => ({ default: module.InformationPage })),
);

async function preloadPath(pathname: string) {
  try {
    await loadPath(pathname);
  } catch {
    // Navigation retries a failed speculative load through React.lazy.
  }
}

function loadPath(pathname: string) {
  if (isAuthRoute(pathname)) return loadAuth();
  if (pathname.startsWith('/events') || pathname === '/') return loadDiscovery();
  if (pathname.startsWith('/booking/')) return loadBooking();
  if (pathname.startsWith('/checkout/')) return loadCheckout();
  if (pathname.startsWith('/account/')) return loadAccount();
  if (pathname === '/about' || pathname === '/terms') return loadInformation();
  return Promise.resolve();
}

function PageLoading({ pathname }: { pathname: string }) {
  const kind = pathname.startsWith('/events/')
    ? 'event'
    : pathname === '/events'
      ? 'listing'
      : pathname.startsWith('/booking/')
        ? 'booking'
        : pathname.startsWith('/checkout/')
          ? 'checkout'
          : pathname.startsWith('/account/')
            ? 'account'
            : pathname === '/about' || pathname === '/terms'
              ? 'information'
              : 'home';

  return (
    <main className={`route-loading route-loading--${kind}`} role="status" aria-busy="true">
      <span className="sr-only">Loading page</span>
      <header className="route-loading__header">
        <BrandLogo />
        <span className="route-loading__line" aria-hidden="true" />
      </header>
      <section className="route-loading__content" aria-hidden="true">
        <div className="route-loading__title route-loading__block" />
        {kind === 'listing' && <div className="route-loading__filters" />}
        {(kind === 'home' || kind === 'event') && (
          <div className="route-loading__hero route-loading__block" />
        )}
        {kind === 'booking' && <div className="route-loading__seats" />}
        {kind === 'checkout' && <div className="route-loading__checkout" />}
        {kind === 'account' && <div className="route-loading__account" />}
        {kind === 'information' && <div className="route-loading__article" />}
        {(kind === 'home' || kind === 'listing') && (
          <div className="route-loading__cards">
            {Array.from({ length: kind === 'home' ? 3 : 4 }, (_, index) => (
              <div className="route-loading__card route-loading__block" key={index} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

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
        onPointerOverCapture={(event) => {
          const target = event.target;
          if (!(target instanceof Element)) return;
          const link = target.closest<HTMLAnchorElement>('a[href]');
          if (link && link.origin === window.location.origin) {
            void preloadPath(new URL(link.href).pathname);
            return;
          }
          const path = target.closest<HTMLElement>('[data-prefetch-path]')?.dataset.prefetchPath;
          if (path) void preloadPath(path);
        }}
        onFocusCapture={(event) => {
          const target = event.target;
          if (!(target instanceof Element)) return;
          const link = target.closest<HTMLAnchorElement>('a[href]');
          if (link && link.origin === window.location.origin)
            void preloadPath(new URL(link.href).pathname);
          else {
            const path = target.closest<HTMLElement>('[data-prefetch-path]')?.dataset.prefetchPath;
            if (path) void preloadPath(path);
          }
        }}
      >
        <Suspense fallback={<PageLoading pathname={location.pathname} />}>
          {auth && !background.current ? (
            <div className="auth-backdrop page-gutter">
              <BrandLogo />
            </div>
          ) : (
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
          )}
        </Suspense>
      </div>
      {auth && (
        <Dialog
          title={authTitle(location.pathname)}
          className={`local-dialog auth-dialog${location.pathname.startsWith('/signup') ? ' auth-dialog-signup' : ''}`}
          style={{ height: `min(${authDialogHeight(location.pathname)}px, calc(100dvh - 24px))` }}
          close={close}
          returnFocus={trigger.current}
        >
          <div className="auth-dialog-body">
            <Suspense
              fallback={
                <div role="status" className="auth-loading" aria-busy="true">
                  Loading form…
                </div>
              }
            >
              <AuthPage key={location.pathname} />
            </Suspense>
          </div>
          <p className="auth-demo">Account details stay in this browser session.</p>
        </Dialog>
      )}
    </FeedbackProvider>
  );
}
