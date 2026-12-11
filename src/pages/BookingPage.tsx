import { HeroImage } from '../components/HeroImage';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { eventBySlug, sectionsFor, sessionsFor, type CatalogEvent } from '../lib/catalog-event';
import { findAdjacentSeats, type SeatPosition } from '../lib/adjacent-seats';
import concertSeats from '../data/concert-seats.json';
import { money, useBooking } from '../state/BookingStore';
import { BookingQuantityDialog } from '../components/BookingQuantityDialog';
import { NotFound, PageShell, useFeedback } from '../components/SiteLayout';
import { EventActions } from '../components/EventActions';

interface Seat extends SeatPosition {
  y: number;
}
const stadiumSeats: Seat[] = Array.from({ length: 96 }, (_, index) => ({
  id: String(index + 1).padStart(2, '0'),
  row: String(Math.floor(index / 12) + 1),
  group: 'stadium',
  x: (index % 12) * 54,
  y: Math.floor(index / 12) * 48,
  width: 28,
  unavailable: [5, 6, 17, 30, 43, 44, 57, 71, 86].includes(index),
}));

function ConcertSections({ choose }: { choose: (section: string) => void }) {
  return (
    <div
      className="map-scroll native-section-map"
      role="region"
      aria-label="Concert section map"
      tabIndex={0}
    >
      <p>Select a section on the map, or use the buttons below.</p>
      <svg viewBox="0 0 704 704" width="704" height="704" aria-label="Concert stage and sections">
        <path d="M117 137 A332 332 0 0 1 587 137 L469 255 A166 166 0 0 0 235 255Z" fill="#999" />
        <text x="352" y="103" textAnchor="middle" fill="#0d0d0d" fontSize="22" fontWeight="700">
          STAGE
        </text>
        {[
          { name: 'C', radius: 327.36, width: 49.28 },
          { name: 'B', radius: 266.41, width: 46.3 },
          { name: 'A', radius: 208.08, width: 46.3 },
        ].map(({ name, radius, width }) => {
          const offset = radius / Math.SQRT2;
          return (
            <a
              key={name}
              href="#choose-seats"
              className="section-map-target"
              aria-label={`Choose Section ${name} on map`}
              onClick={(e) => {
                e.preventDefault();
                choose(name);
              }}
            >
              <path
                d={`M ${352 + offset} ${352 - offset} A ${radius} ${radius} 0 1 1 ${352 - offset} ${352 - offset}`}
                fill="none"
                stroke="#424242"
                strokeWidth={width}
              />
              <text x="352" y={352 + radius + 7} textAnchor="middle" fill="white" fontSize="20">
                {name}
              </text>
            </a>
          );
        })}
        <a
          href="#choose-seats"
          className="section-map-target"
          aria-label="Choose VIP section on map"
          onClick={(e) => {
            e.preventDefault();
            choose('VIP');
          }}
        >
          <circle cx="352" cy="352" r="168.53" fill="#343434" />
          <text x="352" y="360" textAnchor="middle" fill="white" fontSize="22" fontWeight="600">
            VIP+
          </text>
        </a>
      </svg>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {['VIP', 'A', 'B', 'C'].map((section) => (
          <button
            key={section}
            type="button"
            className="native-outline-button"
            onClick={() => choose(section)}
          >
            Section {section === 'VIP' ? 'VIP+' : section}
          </button>
        ))}
      </div>
    </div>
  );
}
function StadiumSections({
  choose,
  selected,
}: {
  choose: (section: string) => void;
  selected?: string;
}) {
  const zones = [
    {
      section: 'T.STANDARD',
      path: 'M550 7 Q730 30 810 180 L745 226 Q680 139 548 100Z M810 180 Q908 350 810 535 L745 490 Q820 350 745 226Z M810 535 Q730 674 550 697 L548 603 Q680 573 745 490Z',
    },
    {
      section: 'T.BRONZ',
      path: 'M588 102 Q677 132 740 217 L674 262 Q642 215 588 194Z M677 265 L744 224 Q816 350 744 489 L677 444 Q731 350 677 265Z M674 447 L740 492 Q677 575 588 604 L588 512 Q642 491 674 447Z',
    },
    { section: 'T.GOLD', path: 'M588 207 Q655 233 669 293 L669 413 Q655 481 588 505Z' },
    {
      section: 'VIP',
      path: 'M307 100 H570 Q595 100 595 128 V185 H282 V128 Q282 100 307 100Z M282 520 H595 V575 Q595 603 570 603 H307 Q282 603 282 575Z',
    },
  ];
  return (
    <div
      className="map-scroll native-section-map native-stadium"
      role="region"
      aria-label="Stadium section map"
      tabIndex={0}
    >
      <p>Select a stadium section on the map, or use the section list.</p>
      <svg viewBox="0 0 860 704" width="860" height="704" aria-label="Stadium seating sections">
        <image href="/assets/venues/stadium.svg" width="860" height="704" />
        {zones.map((zone) => (
          <a
            key={zone.section}
            href="#stadium-section"
            className="stadium-map-target"
            aria-label={`Choose Section ${zone.section} on stadium map`}
            aria-current={selected === zone.section ? 'true' : undefined}
            onClick={(e) => {
              e.preventDefault();
              choose(zone.section);
            }}
          >
            <path d={zone.path} fill="transparent" />
            <title>{zone.section}</title>
          </a>
        ))}
      </svg>
      <div className="grid grid-cols-2 gap-3">
        {[...zones].reverse().map(({ section }) => (
          <button
            key={section}
            type="button"
            className="native-outline-button"
            aria-pressed={selected === section}
            onClick={() => choose(section)}
          >
            Section {section}
          </button>
        ))}
      </div>
    </div>
  );
}
const SeatButton = memo(function SeatButton({
  seat,
  selected,
  select,
}: {
  seat: Seat;
  selected: boolean;
  select: (seat: Seat) => void;
}) {
  return (
    <foreignObject x={seat.x - 6} y={seat.y - 8} width="44" height="44">
      <button
        type="button"
        className={`source-seat native-seat${selected ? ' is-selected' : ''}`}
        disabled={seat.unavailable}
        aria-label={`Seat ${seat.id}, row ${seat.row}`}
        aria-pressed={selected}
        onClick={() => select(seat)}
      >
        <svg viewBox="0 0 28 24" width="28" height="24" aria-hidden="true">
          <path d="M5 2h18v15H5zM2 8h3v12h18V8h3v14H2z" fill="currentColor" />
        </svg>
      </button>
    </foreignObject>
  );
});

function SeatPlan({
  seats,
  selected,
  select,
  sports,
}: {
  seats: Seat[];
  selected: string[];
  select: (seat: Seat) => void;
  sports: boolean;
}) {
  const scroll = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scroll.current)
      scroll.current.scrollLeft = (scroll.current.scrollWidth - scroll.current.clientWidth) / 2;
  }, []);
  return (
    <section className="seat-map-panel min-w-0" aria-label="Choose seats">
      <div className="native-seat-legend">
        <span>
          <i className="available" />
          Available
        </span>
        <span>
          <i className="unavailable" />
          Unavailable
        </span>
        <span>
          <i className="selected" />
          Selected
        </span>
      </div>
      {sports && (
        <p className="mb-4 text-sm text-neutral-300">
          Illustrative seats within the selected stadium section.
        </p>
      )}
      <div
        ref={scroll}
        className="map-scroll native-seat-scroll"
        role="region"
        aria-label="Interactive seating plan. Scroll to explore all seats."
        tabIndex={0}
      >
        <svg viewBox={`-30 -90 800 ${sports ? 540 : 710}`} width="800" height={sports ? 540 : 710}>
          <text x="350" y="-35" textAnchor="middle" fill="#d4d4d4" fontSize="18">
            {sports ? 'PITCH SIDE' : 'STAGE'}
          </text>
          {seats.map((seat) => (
            <SeatButton
              key={seat.id}
              seat={seat}
              selected={selected.includes(seat.id)}
              select={select}
            />
          ))}
        </svg>
      </div>
    </section>
  );
}
function SelectedSeats({ seats, sports }: { seats: Seat[]; sports: boolean }) {
  const { booking, setBooking } = useBooking();
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState('');
  useEffect(() => setFeedback(''), [booking.quantity, booking.section]);
  const chooseTogether = () => {
    const found = findAdjacentSeats(seats, booking.quantity, booking.seats);
    if (!found) {
      setFeedback(
        `No group of ${booking.quantity} seats together is available in this section. Your selection has not changed. Try fewer tickets, another section, or choose seats manually.`,
      );
      return;
    }
    setBooking((previous) => ({
      ...previous,
      seats: found.map((seat) => seat.id),
      row: found[0].row,
      touched: true,
    }));
    setFeedback(
      booking.quantity === 1
        ? `Selected an available seat in row ${found[0].row}.`
        : `Selected ${booking.quantity} seats together in row ${found[0].row}.`,
    );
  };
  return (
    <aside
      aria-label="Your selected seats"
      className="seat-summary native-panel flex flex-col gap-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-xl font-semibold">Your seats</h2>
        <Link to={`/booking/${booking.eventSlug}/sections`} className="native-text-link">
          Change section
        </Link>
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-lg font-semibold">Section {booking.section}</h3>
        <p className="text-lg font-semibold">
          {money(booking.unitPrice)}
          <span className="ml-2 text-sm font-normal text-neutral-300">/ ticket</span>
        </p>
      </div>
      <div className="border-y border-divider py-5">
        <Link to="?state=quantity-dialog" className="native-text-link">
          Change ticket quantity
        </Link>
        <button
          type="button"
          onClick={chooseTogether}
          aria-describedby="adjacent-seats-hint"
          className="native-outline-button mt-3 w-full"
        >
          Find seats together
        </button>
        <p id="adjacent-seats-hint" className="my-3 text-sm leading-6 text-neutral-300">
          Finds {booking.quantity} seats in one row and replaces your current selection.
        </p>
        <div aria-hidden="true" className="my-4 flex gap-1.5">
          {Array.from({ length: booking.quantity }, (_, index) => (
            <span
              key={index}
              className={`h-1.5 flex-1 rounded-sm ${index < booking.seats.length ? 'bg-primary' : 'bg-neutral-500'}`}
            />
          ))}
        </div>
        <p role="status" aria-live="polite" aria-atomic="true" className="text-sm text-neutral-300">
          {booking.seats.length
            ? `${booking.seats.length} of ${booking.quantity} seats selected`
            : 'No seats selected. Choose an available seat on the map.'}
          {feedback && <span className="mt-2 block">{feedback}</span>}
        </p>
        {!!booking.seats.length && (
          <ul aria-label="Selected seats" className="mt-4 flex flex-wrap gap-2">
            {booking.seats.map((seat) => (
              <li
                key={seat}
                className="rounded-md border border-neutral-500 bg-page px-3 py-2 text-sm"
              >
                Seat {seat}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="seat-checkout-bar">
        <div className="seat-checkout-price flex items-baseline justify-between gap-3">
          <span className="text-neutral-300">Ticket subtotal</span>
          <strong className="text-2xl tabular-nums">
            {money(booking.seats.length * booking.unitPrice)}
          </strong>
        </div>
        <p className="seat-checkout-note mt-3 text-sm text-neutral-300">
          Fees and taxes are shown at checkout.
        </p>
        <button
          type="button"
          className="primary-action mt-4 w-full"
          data-prefetch-path="/checkout/locked-price"
          disabled={booking.seats.length !== booking.quantity}
          onClick={() => navigate('/checkout/locked-price')}
        >
          {sports ? 'Get a Ticket' : 'Continue'}
        </button>
      </div>
      {sports && (
        <Link className="native-text-link" to={`/booking/${booking.eventSlug}/seats`}>
          Choose stadium seats manually
        </Link>
      )}
    </aside>
  );
}
function BookingHero({ event, seatPage }: { event: CatalogEvent; seatPage: boolean }) {
  const { booking } = useBooking();
  return (
    <section className="native-event-hero native-booking-hero page-gutter">
      {(event.heroImage || event.image) && (
        <HeroImage
          src={event.heroImage || event.image || ''}
          width="1440"
          height="460"
          alt=""
          fetchPriority="high"
        />
      )}
      <div className="booking-hero-details">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1>{event.title}</h1>
          <div className="flex gap-2">
            <EventActions event={event} />
          </div>
        </div>
        <div className="native-booking-meta">
          <p>{booking.date}</p>
          <p>{booking.venue}</p>
          <p>{money(booking.unitPrice)} / ticket</p>
        </div>
        <dl className="flex flex-wrap gap-x-10 gap-y-3">
          {[
            ['SEC', seatPage ? booking.section : 'Not selected'],
            ['ROW', booking.seats.length ? booking.row : 'Not selected'],
            ['SEAT', booking.seats.join(', ') || 'Not selected'],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-neutral-300">{label}</dt>
              <dd className="mt-1 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
export function BookingPage() {
  const { slug = '' } = useParams();
  const canonical = eventBySlug(slug);
  const { booking, setBooking } = useBooking();
  const location = useLocation();
  const navigate = useNavigate();
  const [parameters] = useSearchParams();
  const { notify } = useFeedback();
  const [sort, setSort] = useState('Source order');
  const event =
    canonical && booking.catalogEvent?.slug === slug
      ? { ...booking.catalogEvent, category: canonical.category, heroImage: canonical.heroImage }
      : canonical;
  const sports = event?.category === 'Sports';
  const seatPage = location.pathname.endsWith('/seats');
  const seats: Seat[] = sports ? stadiumSeats : concertSeats;
  useEffect(() => {
    if (!event) return;
    setBooking((previous) => {
      if (previous.eventSlug === slug && previous.touched) return previous;
      const session = sessionsFor(event)[0];
      return {
        ...previous,
        catalogEvent: event,
        event: event.title,
        eventSlug: slug,
        date: `${session.date} · ${session.time}`,
        venue: session.venue,
        section: sectionsFor(event)[0].name,
        unitPrice: sectionsFor(event)[0].price,
        seats: [],
        quantity: Math.max(1, Math.min(5, previous.quantity)),
        paid: false,
        refunded: false,
        touched: true,
      };
    });
  }, [slug, setBooking]);
  if (!event) return <NotFound event />;
  const choose = (section: string) => {
    const definition = sectionsFor(event).find((item) => item.name === section);
    if (!definition) return;
    setBooking((previous) => {
      const adjacent = sports ? findAdjacentSeats(seats, previous.quantity) : undefined;
      return {
        ...previous,
        event: event.title,
        eventSlug: slug,
        catalogEvent: event,
        section,
        unitPrice: definition.price,
        seats: adjacent?.map((seat) => seat.id) || [],
        row: adjacent?.[0].row || '7',
        touched: true,
        paid: false,
        refunded: false,
      };
    });
    navigate(sports ? `/booking/${slug}/sections?state=ready` : `/booking/${slug}/seats`);
  };
  const select = useCallback(
    (seat: Seat) => {
      setBooking((previous) => {
        if (previous.seats.includes(seat.id))
          return {
            ...previous,
            seats: previous.seats.filter((value) => value !== seat.id),
            touched: true,
          };
        if (previous.seats.length >= previous.quantity) return previous;
        return { ...previous, seats: [...previous.seats, seat.id], row: seat.row, touched: true };
      });
    },
    [setBooking],
  );
  const sections = sectionsFor(event).sort((a, b) =>
    sort === 'Lowest amount'
      ? a.price - b.price
      : sort === 'Highest amount'
        ? b.price - a.price
        : 0,
  );
  const ready = sports && parameters.get('state') === 'ready';
  return (
    <PageShell
      title={`${event.title} · ${seatPage ? 'Choose seats' : 'Choose a section'}`}
      frameId={
        slug === 'adele'
          ? seatPage
            ? '6100:53110'
            : '6100:52981'
          : sports
            ? 'stadium-booking'
            : `booking-${slug}`
      }
    >
      <BookingHero event={event} seatPage={seatPage || ready} />
      <div className="native-booking-layout page-gutter">
        <div className="min-w-0">
          <div className="native-booking-filters">
            <h2>Filters</h2>
            <div className="native-chips">
              <Link to="?state=quantity-dialog">{booking.quantity} tickets</Link>
              {['Perks', 'Front rows', 'Price range'].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() =>
                    notify(`${filter}: all available sections and seats are shown below.`)
                  }
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          {!seatPage ? (
            sports ? (
              <StadiumSections choose={choose} selected={ready ? booking.section : undefined} />
            ) : (
              <ConcertSections choose={choose} />
            )
          ) : (
            <>
              {sports && <StadiumSections choose={choose} selected={booking.section} />}
              <SeatPlan seats={seats} selected={booking.seats} select={select} sports={!!sports} />
            </>
          )}
        </div>
        {seatPage || ready ? (
          <SelectedSeats seats={seats} sports={!!sports} />
        ) : (
          <section aria-label="Available sections" className="flex min-w-0 flex-col gap-4">
            <div className="native-panel flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-lg font-semibold">{sections.length} sections</h2>
              <label className="flex flex-wrap items-center gap-3 text-sm text-neutral-300">
                Sort by
                <select
                  aria-label="Sort sections"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="native-select"
                >
                  <option value="Source order">Recommended order</option>
                  <option value="Lowest amount">Price: low to high</option>
                  <option value="Highest amount">Price: high to low</option>
                </select>
              </label>
            </div>
            {sections.map((section) => (
              <button
                key={section.name}
                type="button"
                className="section-listing native-panel text-left"
                aria-label={`Section ${section.name} ${money(section.price)} per ticket`}
                onClick={() => choose(section.name)}
              >
                <span className="flex flex-wrap items-baseline justify-between gap-3">
                  <span className="text-xl font-semibold">Section {section.name}</span>
                  <span className="text-xl font-semibold">
                    {money(section.price)}
                    <span className="ml-2 text-sm font-normal text-neutral-300">/ ticket</span>
                  </span>
                </span>
                <span className="mt-4 block text-sm text-neutral-300">
                  {booking.quantity} tickets ·{' '}
                  {sports
                    ? 'Seated together in this stadium section'
                    : 'Select seats in this section'}
                </span>
                <span className="mt-4 block text-sm font-semibold text-primary">
                  Choose section
                </span>
              </button>
            ))}
          </section>
        )}
      </div>
      {parameters.get('state') === 'quantity-dialog' && <BookingQuantityDialog />}
    </PageShell>
  );
}
