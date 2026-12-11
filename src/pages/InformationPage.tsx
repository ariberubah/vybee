import { HeroImage } from '../components/HeroImage';
import { Link, useLocation } from 'react-router-dom';
import { PageShell } from '../components/SiteLayout';
import content from '../data/site-content.json';

export function InformationPage() {
  const about = useLocation().pathname === '/about';
  return (
    <PageShell title={about ? 'About us' : 'Terms and privacy'}>
      {about ? (
        <>
          <section className="native-about-hero page-gutter">
            {content.aboutImage && (
              <HeroImage
                src={content.aboutImage}
                width="1440"
                height="634"
                alt=""
                fetchPriority="high"
              />
            )}
            <div>
              <h1>About us</h1>
              <p>
                Vybee brings event discovery, seat selection, and ticket booking into one
                interactive demo.
              </p>
            </div>
          </section>
          <section className="native-prose page-gutter">
            <h2>Choose an event. Make it your night.</h2>
            <p>
              Explore concerts, shows, sports, and festivals using the sample catalog. Pick a
              section, find seats together, and try checkout as a guest or member.
            </p>
            <p>
              The interface uses sample event information and runs locally in your browser. It does
              not sell real tickets, process payments, or send messages.
            </p>
            <h2>Try the booking experience</h2>
            <p>
              Book a sample event and download a ticket with a QR code for each seat. Members can
              preview a ticket discount and a snack or merchandise reward.
            </p>
            <Link className="primary-action" to="/events">
              Browse events
            </Link>
          </section>
        </>
      ) : (
        <article className="native-prose page-gutter">
          <h1>Terms and privacy</h1>
          <p>
            This page describes the current Vybee demonstration. It does not provide terms for a
            live ticketing service.
          </p>
          <h2>Sample events and orders</h2>
          <p>
            Events, dates, venues, availability, and prices are sample content. Completing checkout
            creates a local demo order. No real payment is processed, no seat is reserved, and
            downloaded tickets do not grant venue admission.
          </p>
          <h2>Local account and booking data</h2>
          <p>
            Vybee stores profile details, booking selections, and notification preferences in
            browser session storage. Reloading the page keeps the current session. The demo does not
            send account or booking details to a backend service.
          </p>
          <h2>Passwords and payment forms</h2>
          <p>
            Entered passwords, full card numbers, and card security codes remain in component memory
            while you use the relevant form. The app does not save them to browser storage. Use
            sample information when trying the demo.
          </p>
          <h2>Member benefits and refunds</h2>
          <p>
            Discounts, snacks, merchandise, and refund actions are simulations. No real rewards can
            be collected and no money changes hands.
          </p>
          <h2>Messages and integrations</h2>
          <p>
            The contact form displays a message preview. The app does not send email or SMS, and
            social sign-in is not connected to an OAuth provider.
          </p>
          <Link className="native-text-link" to="/">
            Back to home
          </Link>
        </article>
      )}
    </PageShell>
  );
}
