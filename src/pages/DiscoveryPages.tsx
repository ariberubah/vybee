import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { m, useReducedMotion } from 'framer-motion';
import { events, eventBySlug, sessionsFor, type CatalogEvent } from '../lib/catalog-event';
import genreData from '../data/event-genres.json';
import content from '../data/site-content.json';
import { money, useBooking } from '../state/BookingStore';
import { NotFound, PageShell, useFeedback } from '../components/SiteLayout';

const categories = ['Concerts', 'Shows', 'Sports', 'Festivals'];
const genreChoices: Record<string, string[]> = {
  Concerts: [
    'All',
    'Pop',
    'Rock',
    'Jazz & Blues',
    'Hip-Hop & Rap',
    'Alternative',
    'Classical',
    'Opera',
    'Country',
  ],
  Sports: [
    'All',
    'Running',
    'Basketball',
    'Football',
    'Soccer',
    'Golf',
    'Volleyball',
    'Tennis',
    'Hockey',
    'Motor',
    'Snow Sport',
    'Rugby',
    'Yoga',
  ],
  Shows: [
    'All',
    'Theater',
    'Comedy',
    'Magic',
    'Musical',
    'Circus',
    'Dance',
    'Puppetry',
    'Live Drama',
  ],
  Festivals: ['All', 'Music', 'Food', 'Cultural', 'Film', 'Art'],
};
const genreParameters: Record<string, string> = {
  Concerts: 'concertGenre',
  Sports: 'sportGenre',
  Shows: 'showGenre',
  Festivals: 'festivalGenre',
};
const genres: Record<string, Record<string, { genres: string[] }>> = genreData;

export function EventCard({ event }: { event: CatalogEvent }) {
  const navigate = useNavigate();
  const { setBooking } = useBooking();
  const reducedMotion = useReducedMotion();
  return (
    <m.button
      type="button"
      className="native-event-card event-card"
      aria-label={`View ${event.title}`}
      onClick={() => {
        setBooking((previous) => ({
          ...previous,
          catalogEvent: event,
          event: event.title,
          eventSlug: event.slug,
          date: `${event.date} · ${sessionsFor(event)[0].time}`,
          venue: event.venue,
          unitPrice: event.price,
          seats: [],
          touched: true,
          paid: false,
          refunded: false,
        }));
        navigate(`/events/${event.slug}`);
      }}
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      whileHover={reducedMotion ? undefined : { y: -4 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="native-event-image">
        {event.image && (
          <img
            className="source-graphic"
            src={
              event.image.endsWith('.webp')
                ? event.image.replace(/\.webp$/, '-480.webp')
                : event.image
            }
            alt=""
            width="288"
            height="290"
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className="native-event-copy">
        <h3>{event.title}</h3>
        <p>{event.date}</p>
        <p>{event.venue}</p>
        <p className="native-event-price">
          <span>from</span> {money(event.price)}
        </p>
      </div>
    </m.button>
  );
}
function EventGrid({ items }: { items: CatalogEvent[] }) {
  return items.length ? (
    <div className="native-event-grid">
      {items.map((event) => (
        <EventCard key={event.slug} event={event} />
      ))}
    </div>
  ) : (
    <p className="native-empty-inline">No events found. Try a different search.</p>
  );
}
export function Recommendations({ exclude }: { exclude: string }) {
  return (
    <section className="native-section page-gutter" aria-label="More events">
      <div className="native-section-heading">
        <h2>More events</h2>
        <Link to="/events">See all</Link>
      </div>
      <EventGrid
        items={events.filter((event) => event.home && event.slug !== exclude).slice(0, 4)}
      />
    </section>
  );
}

function EventSearch({ home = false }: { home?: boolean }) {
  const [parameters] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState(parameters.get('query') || '');
  const [place, setPlace] = useState(parameters.get('location') || '');
  const [date, setDate] = useState(parameters.get('date') || '');
  useEffect(() => {
    setQuery(parameters.get('query') || '');
    setPlace(parameters.get('location') || '');
    setDate(parameters.get('date') || '');
  }, [location.search]);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (query.trim()) next.set('query', query.trim());
    if (place.trim()) next.set('location', place.trim());
    if (date) next.set('date', date);
    if (parameters.get('category')) next.set('category', parameters.get('category')!);
    navigate(`/events${next.size ? '?' + next : ''}`);
  };
  return (
    <form
      className={`native-search${home ? ' native-home-search' : ''}`}
      aria-label="Find events"
      onSubmit={submit}
    >
      {home && (
        <nav className="home-category-links" aria-label="Event categories">
          {categories.map((category) => (
            <Link key={category} to={`/events?category=${category}`}>
              {category}
            </Link>
          ))}
        </nav>
      )}
      <div className="native-search-fields">
        <label>
          What
          <input
            type="search"
            aria-label="Search events"
            placeholder="Search events"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label>
          Where
          <input
            type="search"
            aria-label="Location"
            placeholder="Location"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
          />
        </label>
        <label>
          When
          <input
            type="date"
            aria-label="Event date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <button type="submit" aria-label="Search events" className="primary-action">
          Search
        </button>
      </div>
    </form>
  );
}
function GenreSection({ category }: { category: string }) {
  const [parameters, setParameters] = useSearchParams();
  const reducedMotion = useReducedMotion();
  const parameter = genreParameters[category];
  const requested = parameters.get(parameter) || 'All';
  const active = genreChoices[category].includes(requested) ? requested : 'All';
  const items = events.filter(
    (event) =>
      event.home &&
      event.category === category &&
      (active === 'All' || genres[category]?.[event.title]?.genres.includes(active)),
  );
  return (
    <m.section
      className="native-section page-gutter"
      aria-label={category}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="native-section-heading">
        <h2>
          {category === 'Concerts'
            ? 'Concert'
            : category === 'Sports'
              ? 'Sport'
              : category === 'Shows'
                ? 'Show'
                : 'Festival'}
        </h2>
        <Link to={`/events?category=${category}`}>See all</Link>
      </div>
      <div className="native-chips" aria-label={`${category} genres`}>
        {genreChoices[category].map((genre) => (
          <button
            key={genre}
            type="button"
            aria-pressed={active === genre}
            onClick={() => {
              if (active === genre) return;
              const next = new URLSearchParams(parameters);
              if (genre === 'All') next.delete(parameter);
              else next.set(parameter, genre);
              setParameters(next, { preventScrollReset: true });
            }}
          >
            {genre}
          </button>
        ))}
      </div>
      {items.length ? (
        <EventGrid items={items} />
      ) : (
        <p className="native-empty-inline">
          No events with confirmed genre information for {active}. Choose All to see every event.
        </p>
      )}
    </m.section>
  );
}
export function SingerMarquee() {
  const reduced = !!useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      ref={section}
      className="singers-section"
      aria-label="Top singers"
      data-paused={paused || !visible || reduced}
      data-reduced-motion={reduced}
    >
      <div className="page-gutter singers-heading">
        <div>
          <h2 className="text-3xl font-semibold">Top singers</h2>
          <p className="mt-3 text-neutral-300">Browse performers in the sample event catalog.</p>
        </div>
        {!reduced && (
          <button
            type="button"
            className="marquee-toggle"
            aria-label={paused ? 'Play singer animation' : 'Pause singer animation'}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? 'Play' : 'Pause'}
          </button>
        )}
      </div>
      <div className="singer-lanes">
        {[content.singers, [...content.singers].reverse()].map((singers, row) => (
          <div
            key={row}
            className="singer-lane"
            role="group"
            aria-label={`Singer row ${row + 1}`}
            tabIndex={0}
          >
            <div className="singer-track" data-direction={row ? 'right' : 'left'}>
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="singer-group"
                  aria-hidden={copy === 1 || undefined}
                  inert={copy === 1 || undefined}
                >
                  <div className="singer-sequence">
                    {singers.map((singer) => (
                      <Link
                        key={singer.name}
                        className="native-singer singer-item"
                        to={
                          events.some((event) => event.title === singer.name)
                            ? `/events/${events.find((event) => event.title === singer.name)!.slug}`
                            : `/events?query=${encodeURIComponent(singer.name)}`
                        }
                      >
                        <img src={singer.image} alt="" width="75" height="75" loading="lazy" />
                        <span>
                          <strong>{singer.name}</strong>
                          <span>{singer.detail}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
const faq = [
  [
    'How do I book a ticket?',
    'Choose a sample event, select a section and seats, then enter buyer details and complete the demo checkout.',
  ],
  [
    'Can I book without an account?',
    'Yes. Guest checkout only needs buyer details. A local demo account lets you preview member benefits.',
  ],
  [
    'Where can I find my tickets?',
    'After checkout, download an HTML ticket or open Tickets in your account. Each seat has its own demo QR code.',
  ],
  [
    'I haven’t received my e-ticket. What should I do?',
    'This demo does not send email. Use Download ticket on the order confirmation page to save your ticket locally.',
  ],
  [
    'Are payments and member rewards real?',
    'No. Payments, discounts, snacks, merchandise and refunds are simulations. No money is charged and no rewards can be redeemed.',
  ],
];
export function FAQ() {
  const [opened, setOpened] = useState<number>();
  const reducedMotion = useReducedMotion();
  return (
    <section className="native-faq page-gutter" aria-label="Frequently Asked Questions">
      <h2>Frequently Asked Questions</h2>
      <p>Booking, tickets, and what to expect from the Vybee demo.</p>
      {faq.map(([question, answer], index) => (
        <div key={question}>
          <h3>
            <button
              type="button"
              aria-expanded={opened === index}
              aria-controls={`faq-answer-${index}`}
              onClick={() => setOpened((value) => (value === index ? undefined : index))}
            >
              {question}
              <span aria-hidden="true">{opened === index ? '−' : '+'}</span>
            </button>
          </h3>
          {opened === index && (
            <m.p
              id={`faq-answer-${index}`}
              initial={reducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: reducedMotion ? 0 : 0.2 }}
            >
              {answer}
            </m.p>
          )}
        </div>
      ))}
    </section>
  );
}
export function HomePage() {
  const reduced = useReducedMotion();
  const [parameters] = useSearchParams();
  const status = Object.entries(genreParameters)
    .flatMap(([category, parameter]) => {
      const genre = parameters.get(parameter);
      if (!genre || genre === 'All' || !genreChoices[category].includes(genre)) return [];
      const count = events.filter(
        (event) =>
          event.home &&
          event.category === category &&
          genres[category]?.[event.title]?.genres.includes(genre),
      ).length;
      return [`${category}, ${genre}: ${count} matching ${count === 1 ? 'event' : 'events'}.`];
    })
    .join(' ');
  return (
    <PageShell title="Home" frameId="6097:50922">
      <p role="status" className="sr-only" aria-live="polite" aria-atomic="true">
        {status}
      </p>
      <section className="native-home-hero">
        <img
          src={content.homeImage}
          alt=""
          width="1440"
          height="840"
          fetchPriority="high"
          className="native-home-backdrop"
        />
        <m.div
          className="native-hero-content page-gutter"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>
            What <span>Concert</span> would
            <br className="hidden sm:block" /> you like to go to?
          </h1>
          <p>Find your next concert, show, sports event, or festival.</p>
          <EventSearch home />
          <div className="native-home-benefits">
            <span>Book Anytime</span>
            <span>Choose Your Seats</span>
            <span>Member Benefits</span>
          </div>
        </m.div>
      </section>
      {['Concerts', 'Sports', 'Shows', 'Festivals'].map((category) => (
        <GenreSection key={category} category={category} />
      ))}
      <SingerMarquee />
      <section className="native-feature-section page-gutter" aria-label="Booking features">
        {[
          ['Your seats, your choice', 'Explore sections and find seats together before checkout.'],
          ['Guest or member', 'Book as a guest or preview the member discount and reward options.'],
          ['Keep your ticket', 'Download your demo ticket with a QR code for each seat.'],
        ].map(([heading, body], index) => (
          <m.article
            key={heading}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.28, delay: reduced ? 0 : index * 0.06 }}
          >
            <h2>{heading}</h2>
            <p>{body}</p>
          </m.article>
        ))}
      </section>
      <FAQ />
    </PageShell>
  );
}

export function EventListPage() {
  const [parameters, setParameters] = useSearchParams();
  const category = parameters.get('category') || 'Concerts';
  const query = parameters.get('query')?.toLowerCase() || '';
  const place = parameters.get('location')?.toLowerCase() || '';
  const price = parameters.get('price') || '';
  const date = parameters.get('date');
  const items = events.filter(
    (event) =>
      (!query ? event.category === category : event.title.toLowerCase().includes(query)) &&
      (!place || event.venue.toLowerCase().includes(place)) &&
      (!price ||
        price === 'All' ||
        (price === 'Under $200'
          ? event.price < 200
          : price === 'Over $500'
            ? event.price > 500
            : event.price >= 200 && event.price <= 500)) &&
      (!date ||
        new Date(event.date).toLocaleDateString('en-CA') ===
          new Date(`${date}T12:00:00`).toLocaleDateString('en-CA')),
  );
  const change = (key: string, value: string) => {
    const next = new URLSearchParams(parameters);
    if (value === 'All') next.delete(key);
    else next.set(key, value);
    setParameters(next);
  };
  return (
    <PageShell title={`${category} events`} frameId="6097:51224">
      <div className="native-catalog-banner page-gutter">
        <h1>{category}</h1>
        <p>Explore sample events and choose your seats.</p>
      </div>
      <section className="native-section page-gutter" aria-label="Event results">
        <EventSearch />
        <div className="native-list-filters">
          <label>
            What
            <select
              aria-label="Event category"
              value={category}
              onChange={(e) => change('category', e.target.value)}
            >
              {categories.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
          <label>
            Where
            <select
              aria-label="Filter location"
              value={parameters.get('location') || 'All'}
              onChange={(e) => change('location', e.target.value)}
            >
              {['All', ...new Set(events.map((event) => event.venue))].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
          <label>
            Price
            <select
              aria-label="Ticket price"
              value={price || 'All'}
              onChange={(e) => change('price', e.target.value)}
            >
              {['All', 'Under $200', '$200 - $500', 'Over $500'].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
        </div>
        <h2 className="mb-6 text-2xl font-semibold">
          {query ? `Your search: ${parameters.get('query')}` : `${items.length} sample events`}
        </h2>
        <EventGrid items={items} />
      </section>
      <FAQ />
    </PageShell>
  );
}

export function EventActions({ event }: { event: CatalogEvent }) {
  const [saved, setSaved] = useState(false);
  const { notify, showMessage } = useFeedback();
  return (
    <>
      <button
        type="button"
        className="native-icon-button"
        aria-label="Share event"
        onClick={() => {
          const url = `${window.location.origin}/events/${event.slug}`;
          if (navigator.clipboard)
            void navigator.clipboard
              .writeText(url)
              .then(() => notify('Event link copied.'))
              .catch(() => showMessage('Share event', url));
          else showMessage('Share event', url);
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="5" cy="12" r="3" />
          <circle cx="18" cy="5" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8 10 7-4M8 14l7 4" />
        </svg>
      </button>
      <button
        type="button"
        className="native-icon-button"
        aria-label="Save event"
        aria-pressed={saved}
        onClick={() => {
          setSaved((value) => !value);
          notify(saved ? 'Event removed from saved events.' : 'Event saved.');
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill={saved ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M6 3h12v18l-6-4-6 4V3Z" />
        </svg>
      </button>
    </>
  );
}
export function EventDetailPage() {
  const { slug = '' } = useParams();
  const canonical = eventBySlug(slug);
  const { booking, setBooking } = useBooking();
  const navigate = useNavigate();
  if (!canonical) return <NotFound event />;
  const event =
    booking.catalogEvent?.slug === slug
      ? {
          ...booking.catalogEvent,
          category: canonical.category,
          sessions: canonical.sessions,
          heroImage: canonical.heroImage,
          portrait: canonical.portrait,
        }
      : canonical;
  const sessions = sessionsFor(event);
  return (
    <PageShell
      title={event.title}
      frameId={
        slug === 'adele'
          ? '6100:52916'
          : slug === 'chelsea-liverpool'
            ? '5297:30106'
            : `event-${slug}`
      }
    >
      <section className="native-event-hero page-gutter">
        {(event.heroImage || event.image) && (
          <img
            src={event.heroImage || event.image || ''}
            width="1440"
            height="460"
            alt=""
            fetchPriority="high"
          />
        )}
        <div>
          <h1>{event.title}</h1>
          <p>
            {slug === 'adele'
              ? 'A Night to Remember: Adele Live with Her Greatest Hits'
              : 'Choose your session and seats.'}
          </p>
        </div>
      </section>
      <div className="native-event-detail page-gutter">
        <section className="min-w-0" aria-label="Dates and venues">
          <h2 className="text-2xl font-semibold">Dates and venues</h2>
          <p className="mt-3 mb-6 text-sm text-neutral-300">
            Choose a performance to select your tickets. Dates shown are sample data.
          </p>
          <div className="flex flex-col gap-6">
            {sessions.map((session, index) => (
              <article key={`${session.date}-${index}`} className="event-schedule">
                <div className="event-schedule-copy">
                  <h3 className="event-venue">{session.venue}</h3>
                  <div className="event-schedule-meta">
                    <p>{session.date}</p>
                    <p>{session.time}</p>
                  </div>
                </div>
                <div className="event-schedule-actions">
                  <EventActions event={event} />
                  <button
                    className="primary-action"
                    type="button"
                    onClick={() => {
                      setBooking((previous) => ({
                        ...previous,
                        catalogEvent: event,
                        event: event.title,
                        eventSlug: event.slug,
                        date: `${session.date} · ${session.time}`,
                        venue: session.venue,
                        unitPrice: event.price,
                        seats: [],
                        touched: true,
                        paid: false,
                        refunded: false,
                      }));
                      navigate(`/booking/${event.slug}/sections?state=quantity-dialog`);
                    }}
                  >
                    Get Tickets
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
        <aside className="native-event-portrait" aria-label="Event photo">
          {(event.portrait || event.image) && (
            <img
              src={event.portrait || event.image || ''}
              alt={event.title}
              width="288"
              height="374"
            />
          )}
          <p>{event.venue}</p>
        </aside>
      </div>
      <Recommendations exclude={event.slug} />
    </PageShell>
  );
}
