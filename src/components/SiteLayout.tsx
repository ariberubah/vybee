import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SiteHeader } from './SiteHeader';
import { MobileHeader } from './MobileHeader';
import { BrandLogo } from './BrandLogo';
import { ShowcaseContact } from './ShowcaseContact';
import { Dialog } from './Dialog';
import { accountLinks, type PageNavigation } from '../lib/navigation';
import { eventBySlug } from '../lib/catalog-event';
import { useBooking } from '../state/BookingStore';
import { m, useReducedMotion } from 'framer-motion';

type Feedback = {
  notify: (message: string) => void;
  showMessage: (title: string, body: string) => void;
};
const FeedbackContext = createContext<Feedback | null>(null);
export function useFeedback() {
  const value = useContext(FeedbackContext);
  if (!value) throw new Error('Missing feedback provider');
  return value;
}
export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('');
  const [dialog, setDialog] = useState<{ title: string; body: string }>();
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 5000);
    return () => clearTimeout(timer);
  }, [message]);
  return (
    <FeedbackContext.Provider
      value={{ notify: setMessage, showMessage: (title, body) => setDialog({ title, body }) }}
    >
      {children}
      <div className="native-feedback" role="status" aria-live="polite" aria-atomic="true">
        {message}
      </div>
      {dialog && (
        <Dialog title={dialog.title} close={() => setDialog(undefined)}>
          <p className="break-words whitespace-pre-line">{dialog.body}</p>
        </Dialog>
      )}
    </FeedbackContext.Provider>
  );
}
export function PageShell({
  children,
  title,
  frameId,
}: {
  children: ReactNode;
  title: string;
  frameId?: string;
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const { account, resetAccount } = useBooking();
  const [contact, setContact] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const reducedMotion = useReducedMotion();
  const accountPage = location.pathname.startsWith('/account/');
  const slug = location.pathname.match(/^\/(?:events|booking)\/([^/]+)/)?.[1];
  const page: PageNavigation = {
    name: location.pathname === '/' ? 'Home' : title,
    section: accountPage ? 'account' : undefined,
    catalogCategory: slug ? eventBySlug(slug)?.category : undefined,
  };
  useEffect(() => {
    document.title = `${title} | Vybee`;
    window.scrollTo(0, 0);
  }, [title, location.pathname]);
  const logOut = () => {
    resetAccount();
    navigate('/');
  };
  const content = (
    <>
      <SiteHeader frame={page} sourceId="site-header" loggedIn={account.loggedIn} />
      <MobileHeader frame={page} logOut={logOut} />
      <m.div
        key={location.pathname}
        id="page-content"
        data-motion="page"
        tabIndex={-1}
        className="native-page-content"
        initial={reducedMotion ? false : { y: 24 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </m.div>
      {!accountPage && (
        <footer className="native-footer page-gutter">
          <Link to="/" aria-label="Vybee home" className="brand">
            <BrandLogo />
          </Link>
          <nav aria-label="Footer">
            <Link to="/">Home</Link>
            <button
              type="button"
              onClick={() => {
                setContact(true);
                requestAnimationFrame(() =>
                  document.getElementById('contact-vybee')?.scrollIntoView({ block: 'start' }),
                );
              }}
            >
              Contact us
            </button>
            <Link to="/about">About us</Link>
            <Link to="/terms">Privacy Policy</Link>
          </nav>
          <p>Vybee · Event booking demo</p>
        </footer>
      )}
      {contact && <ShowcaseContact />}
      <p className="native-demo-note">
        Vybee showcase · Sample events and local bookings. No real payments or emails.
      </p>
    </>
  );
  return (
    <main
      key={location.pathname}
      data-frame={frameId || title.toLowerCase().replaceAll(' ', '-')}
      className={`design-page native-page${accountPage ? ' native-account' : ''}${collapsed ? ' sidebar-collapsed' : ''}`}
    >
      {accountPage ? (
        <>
          <aside className="native-sidebar" aria-label="Account sidebar">
            <div className="flex items-center justify-between gap-3">
              <Link to="/" className="brand" aria-label="Vybee home">
                <BrandLogo />
              </Link>
              <button
                type="button"
                className="native-icon-button"
                aria-label={collapsed ? 'Expand sidebar' : 'Minimize sidebar'}
                onClick={() => setCollapsed((value) => !value)}
              >
                {collapsed ? '»' : '«'}
              </button>
            </div>
            <nav aria-label="Account">
              {accountLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  to={href}
                  aria-current={location.pathname.startsWith(href) ? 'page' : undefined}
                  title={collapsed ? label : undefined}
                >
                  {collapsed ? label.slice(0, 1) : label}
                </Link>
              ))}
            </nav>
            <button type="button" className="native-text-button" onClick={logOut}>
              Log out
            </button>
            {!collapsed && (
              <div className="native-sidebar-member">
                <h2>Member benefits</h2>
                <p>Preview discounts and a snack or merch reward at checkout.</p>
                <Link to="/checkout/quantity#membership" className="primary-action">
                  See plans
                </Link>
              </div>
            )}
          </aside>
          <div className="min-w-0">{content}</div>
        </>
      ) : (
        content
      )}
    </main>
  );
}
export function NotFound({ event = false }: { event?: boolean }) {
  return (
    <PageShell title={event ? 'Event not found' : 'Page not found'} frameId="8067:22606">
      <section className="native-empty page-gutter">
        <h1>{event ? 'Event not found' : 'Page not found'}</h1>
        <p>Choose an event from the catalog to continue.</p>
        <Link className="primary-action" to="/events">
          Browse events
        </Link>
      </section>
    </PageShell>
  );
}
