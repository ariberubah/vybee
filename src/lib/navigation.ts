export interface PageNavigation {
  name: string;
  section?: string | null;
  catalogCategory?: string;
}
export const browseLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shows', href: '/events?category=Shows' },
  { label: 'Concerts', href: '/events?category=Concerts' },
  { label: 'Sports', href: '/events?category=Sports' },
  { label: 'Festivals', href: '/events?category=Festivals' },
] as const;
export const accountLinks = [
  { label: 'Tickets', href: '/account/tickets' },
  { label: 'Personal info', href: '/account/personal-info' },
  { label: 'Payment', href: '/account/payment-methods' },
  { label: 'Notification', href: '/account/notifications' },
  { label: 'Setting', href: '/account/settings' },
] as const;
export function accountDestination(page: PageNavigation) {
  return page.section === 'account'
    ? accountLinks.find((link) => link.label === page.name)?.href
    : undefined;
}
export function isCurrentDestination(
  href: string,
  pathname: string,
  search: string,
  page: PageNavigation,
) {
  const destination = new URL(href, window.location.origin);
  if (/^\/(events|booking)\//.test(pathname) && destination.pathname === '/events')
    return destination.searchParams.get('category') === (page.catalogCategory || 'Concerts');
  if (destination.pathname === '/account/tickets') return pathname.startsWith(destination.pathname);
  if (destination.pathname !== pathname) return false;
  return (
    pathname !== '/events' ||
    destination.searchParams.get('category') ===
      (new URLSearchParams(search).get('category') || 'Concerts')
  );
}
