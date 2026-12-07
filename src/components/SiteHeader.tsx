import { Link, useLocation } from 'react-router-dom';
import type { PageNavigation } from '../lib/navigation';
import { browseLinks, isCurrentDestination } from '../lib/navigation';
import { LanguagePicker } from './LanguagePicker';
import { BrandLogo } from './BrandLogo';

export function SiteHeader({
  frame,
  sourceId,
  loggedIn,
}: {
  frame: PageNavigation;
  sourceId: string;
  loggedIn: boolean;
}) {
  const location = useLocation();
  return (
    <header
      className={`site-header w-full border-b border-divider/50 ${frame.name === 'Home' ? 'home-header' : 'bg-page'}`}
      data-node={sourceId}
      data-name="Header"
    >
      <div className="page-gutter desktop-navbar">
        <Link to="/" className="brand navbar-brand" aria-label="Vybee home">
          <BrandLogo />
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav-links">
          {browseLinks.map(({ label, href }) => (
            <Link
              key={href}
              to={href}
              className="navbar-link"
              aria-current={
                isCurrentDestination(href, location.pathname, location.search, frame)
                  ? 'page'
                  : undefined
              }
            >
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="navbar-actions">
          <LanguagePicker />
          <Link to={loggedIn ? '/account/tickets' : '/signup'} className="navbar-join">
            {loggedIn ? 'My tickets' : 'Sign up'}
          </Link>
        </div>
      </div>
    </header>
  );
}
