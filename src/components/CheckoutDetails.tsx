import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { bookingCosts, money, useBooking, type BuyerDetails } from '../state/BookingStore';
import { buyerErrors } from '../lib/buyer';
import { CheckoutMembership, OrderBenefits } from './CheckoutMembership';

const panel = 'min-w-0 rounded-xl border border-neutral-500 bg-surface p-5 sm:p-6';
const secondary =
  'inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4';

export function CheckoutSummary({ readOnly = false }: { readOnly?: boolean }) {
  const { booking } = useBooking();
  const costs = bookingCosts(booking);
  return (
    <aside aria-label="Order summary" className={`${panel} flex flex-col gap-6`}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-xl font-semibold">Order summary</h2>
        {!readOnly && (
          <Link to={`/booking/${booking.eventSlug}/seats`} className={secondary}>
            Change seats
          </Link>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-2xl font-semibold">{booking.event}</h3>
        <p className="text-neutral-300">{booking.date}</p>
        <p className="break-words text-sm leading-6 text-neutral-300">{booking.venue}</p>
      </div>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-3 text-sm">
        <dt className="text-neutral-300">Section</dt>
        <dd className="text-right">{booking.section}</dd>
        <dt className="text-neutral-300">Row</dt>
        <dd className="text-right">{booking.row}</dd>
        <dt className="text-neutral-300">Seats</dt>
        <dd className="break-words text-right">{booking.seats.join(', ') || 'Not selected'}</dd>
        <dt className="text-neutral-300">Tickets</dt>
        <dd className="text-right">{booking.quantity}</dd>
      </dl>
      <section aria-label="Price breakdown" className="border-t border-divider pt-5">
        <h3 className="mb-4 font-semibold">Price breakdown</h3>
        <dl className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-4 text-sm tabular-nums">
          <dt>
            Tickets{' '}
            <span className="block text-neutral-300">
              {booking.quantity} × {money(booking.unitPrice)}
            </span>
          </dt>
          <dd className="text-right">{money(costs.tickets)}</dd>
          <dt>
            Service fees{' '}
            <span className="block text-neutral-300">
              {booking.quantity} × {money(booking.fee)}
            </span>
          </dt>
          <dd className="text-right">{money(costs.fees)}</dd>
          <dt>
            Taxes{' '}
            <span className="block text-neutral-300">
              {booking.quantity} × {money(booking.tax)}
            </span>
          </dt>
          <dd className="text-right">{money(costs.taxes)}</dd>
          {costs.discount > 0 && (
            <>
              <dt>
                Member discount{' '}
                <span className="block text-neutral-300">
                  {booking.membership?.discountPercent}% of tickets · Demo
                </span>
              </dt>
              <dd className="text-right">−{money(costs.discount)}</dd>
            </>
          )}
          <dt className="border-t border-divider pt-4 text-lg font-semibold">Total (USD)</dt>
          <dd className="border-t border-divider pt-4 text-right text-2xl font-semibold">
            {money(costs.total)}
          </dd>
        </dl>
        <p className="mt-4 text-sm leading-6 text-neutral-300">
          Includes all fees and taxes shown above.
        </p>
      </section>
      {!readOnly && <OrderBenefits />}
    </aside>
  );
}

export function CheckoutBuyerForm() {
  const { booking, account, setBooking } = useBooking();
  const navigate = useNavigate();
  const buyer = booking.buyer || {
    name: account.loggedIn ? `${account.name} ${account.lastName}`.trim() : '',
    email: account.loggedIn ? account.email : '',
    phone: account.loggedIn ? account.phone : '',
  };
  const [errors, setErrors] = useState<Partial<Record<keyof BuyerDetails, string>>>({});
  const [seatError, setSeatError] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next = buyerErrors(buyer);
    setErrors(next);
    const missingSeats = booking.seats.length !== booking.quantity;
    setSeatError(missingSeats);
    if (Object.keys(next).length || missingSeats) {
      requestAnimationFrame(() =>
        document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    setBooking((previous) => ({
      ...previous,
      buyer: { name: buyer.name.trim(), email: buyer.email.trim(), phone: buyer.phone.trim() },
      touched: true,
    }));
    navigate('/checkout/select-card');
  };
  return (
    <form
      noValidate
      onSubmit={submit}
      aria-label="Buyer details"
      className={`${panel} flex flex-col gap-6`}
    >
      <div>
        <h1 className="text-2xl font-semibold">Buyer details</h1>
        <p className="mt-2 text-sm leading-6 text-neutral-300">
          {account.loggedIn
            ? 'Your profile details are filled in. You can edit them for this order without changing your profile.'
            : 'Buy as a guest. No account or login is required.'}
        </p>
      </div>
      <div>
        <label htmlFor="checkout-quantity" className="mb-2 block font-medium">
          Ticket quantity
        </label>
        <select
          id="checkout-quantity"
          value={booking.quantity}
          onChange={(event) => {
            const quantity = Number(event.target.value);
            setBooking((previous) => ({
              ...previous,
              quantity,
              seats: previous.seats.slice(0, quantity),
              touched: true,
            }));
            setSeatError(false);
          }}
          className="min-h-12 w-full rounded-lg border border-neutral-500 bg-page px-3 text-base"
        >
          {Array.from(
            { length: Math.max(1, booking.seats.length, booking.quantity) },
            (_, index) => (
              <option key={index + 1} value={index + 1}>
                {index + 1}
              </option>
            ),
          )}
        </select>
        <Link to={`/booking/${booking.eventSlug}/seats`} className={secondary}>
          Choose more tickets or change seats
        </Link>
        {seatError && (
          <p role="alert" className="text-sm text-white">
            Select one seat for each ticket before continuing.
          </p>
        )}
      </div>
      <CheckoutMembership />
      {(['name', 'email', 'phone'] as const).map((key) => (
        <div key={key}>
          <label htmlFor={`buyer-${key}`} className="mb-2 block font-medium">
            {key === 'name'
              ? 'Full name'
              : key === 'email'
                ? 'Email address'
                : 'Phone number (optional)'}
          </label>
          <input
            id={`buyer-${key}`}
            type={key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text'}
            autoComplete={key === 'phone' ? 'tel' : key}
            required={key !== 'phone'}
            value={buyer[key]}
            aria-invalid={!!errors[key]}
            aria-describedby={
              errors[key] ? `buyer-${key}-error` : key === 'email' ? 'buyer-email-help' : undefined
            }
            onChange={(event) => {
              setBooking((previous) => ({
                ...previous,
                buyer: { ...buyer, [key]: event.target.value },
              }));
              setErrors((previous) => ({ ...previous, [key]: undefined }));
            }}
            className="min-h-12 w-full rounded-lg border border-neutral-500 bg-page px-3 py-2 text-base"
          />
          {key === 'email' && (
            <p id="buyer-email-help" className="mt-2 text-sm text-neutral-300">
              Use the email address you want associated with this order.
            </p>
          )}
          {errors[key] && (
            <p id={`buyer-${key}-error`} role="alert" className="mt-2 text-sm text-white">
              {errors[key]}
            </p>
          )}
        </div>
      ))}
      <button type="submit" className="primary-action">
        Confirm
      </button>
      <p className="text-sm leading-6 text-neutral-300">
        Demo checkout. No real payment or ticket email will be sent.
      </p>
    </form>
  );
}

export function CheckoutReview({ pay }: { pay: () => void }) {
  const { booking, account } = useBooking();
  return (
    <section aria-label="Review order" className={`${panel} flex flex-col gap-6`}>
      <h1 className="text-2xl font-semibold">Review your order</h1>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-semibold">Buyer details</h2>
        <Link to="/checkout/quantity" className={secondary}>
          Edit buyer details
        </Link>
      </div>
      {booking.buyer ? (
        <div className="flex flex-col gap-2 break-words">
          <p>{booking.buyer.name}</p>
          <p>{booking.buyer.email}</p>
          {booking.buyer.phone && <p>{booking.buyer.phone}</p>}
        </div>
      ) : (
        <p>Add your name and email before completing this order.</p>
      )}
      <p className="text-sm text-neutral-300">
        {account.loggedIn ? 'Signed-in checkout' : 'Guest checkout'}
      </p>
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-divider pt-5">
        <h2 className="font-semibold">Payment method</h2>
        <p>
          {['Stripe', 'Visa'].includes(booking.method) ? 'Credit or debit card' : booking.method}
        </p>
        <Link to="/checkout/select-card" className={secondary}>
          Change payment method
        </Link>
      </div>
      <p className="text-sm leading-6 text-neutral-300">
        This is a demo payment. No charge will be made and no ticket email will be sent.
      </p>
      <button type="button" className="primary-action" onClick={pay}>
        Pay
      </button>
    </section>
  );
}
