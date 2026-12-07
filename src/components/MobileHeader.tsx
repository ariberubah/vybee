import { useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  accountLinks,
  browseLinks,
  isCurrentDestination,
  type PageNavigation,
} from '../lib/navigation';
import { useBooking } from '../state/BookingStore';
import { Dialog } from './Dialog';
import { LanguagePicker } from './LanguagePicker';
import { BrandLogo } from './BrandLogo';

export function MobileHeader({ frame, logOut }: { frame: PageNavigation; logOut: () => void }) {
  const [open, setOpen] = useState(false);
  const { account } = useBooking();
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const location = useLocation();
  const current = (href: string) =>
    isCurrentDestination(href, location.pathname, location.search, frame);
  return (
    <header className="mobile-header">
      <div className="mobile-header-row">
        <Link to="/" className="brand" aria-label="Vybee home">
          <BrandLogo />
        </Link>
        <div className="mobile-header-actions">
          <LanguagePicker />
          <button
            ref={trigger}
            type="button"
            aria-label="Open navigation"
            aria-haspopup="dialog"
            aria-controls={open ? id : undefined}
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="mobile-menu-button"
          >
            <span className="menu-glyph" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            Menu
          </button>
        </div>
      </div>
      {open && (
        <Dialog
          id={id}
          title="Navigation"
          close={() => setOpen(false)}
          returnFocus={trigger.current}
          className="navigation-dialog"
        >
          <nav aria-label="Main navigation">
            <p className="navigation-group-label">Browse events</p>
            <div className="navigation-links">
              {browseLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  to={href}
                  aria-current={current(href) ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </div>
            <p className="navigation-group-label">Your account</p>
            <div className="navigation-links">
              {accountLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  to={href}
                  aria-current={current(href) ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </div>
            <div className="navigation-session">
              {account.loggedIn ? (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    logOut();
                  }}
                >
                  Log out
                </button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)}>
                    Log in
                  </Link>
                  <Link to="/signup" onClick={() => setOpen(false)}>
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </nav>
        </Dialog>
      )}
      {location.pathname.startsWith('/account/') && (
        <nav className="mobile-account-nav" aria-label="Account">
          {accountLinks.map(({ label, href }) => (
            <Link key={href} to={href} aria-current={current(href) ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
