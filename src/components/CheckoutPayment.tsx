import { useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBooking } from '../state/BookingStore';
import { cardErrors, formatCardNumber, formatExpiry, type PaymentCard } from '../lib/payment-card';

const panel =
  'flex min-w-0 flex-col gap-6 rounded-xl border border-neutral-500 bg-surface p-5 sm:p-6';
const secondary =
  'inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4';

export function CheckoutPaymentMethod() {
  const { booking, setBooking } = useBooking();
  const navigate = useNavigate();
  const [method, setMethod] = useState(['Visa', 'Stripe'].includes(booking.method) ? 'Stripe' : '');
  const [error, setError] = useState('');
  const fieldset = useRef<HTMLFieldSetElement>(null);
  return (
    <form
      className={panel}
      aria-label="Payment method"
      onSubmit={(event) => {
        event.preventDefault();
        if (!method) {
          setError('Choose a card payment method to continue.');
          fieldset.current?.querySelector('input')?.focus();
          return;
        }
        setBooking((previous) => ({ ...previous, method, touched: true }));
        navigate('/checkout/card');
      }}
    >
      <div>
        <h1 className="text-2xl font-semibold">Choose a payment method</h1>
        <p className="mt-2 text-sm leading-6 text-neutral-300">
          Select how to pay for this demo order.
        </p>
      </div>
      <fieldset
        ref={fieldset}
        className="flex min-w-0 flex-col gap-3"
        aria-describedby={error ? 'payment-method-error' : 'payment-method-help'}
      >
        <legend className="mb-3 font-medium">Card payments</legend>
        {(['Stripe'] as const).map((value) => (
          <label
            key={value}
            className={`flex min-h-16 cursor-pointer items-center gap-4 rounded-lg border p-4 ${method === value ? 'border-primary bg-page' : 'border-neutral-500 hover:bg-neutral-800'}`}
          >
            <input
              type="radio"
              name="payment-method"
              value={value}
              aria-label="Credit or debit card"
              checked={method === value}
              onChange={() => {
                setMethod(value);
                setError('');
              }}
              className="h-5 w-5 shrink-0 accent-primary"
            />
            <span>
              <span className="block font-medium">Credit or debit card</span>
              <span className="mt-1 block text-sm text-neutral-300">
                16 digit card · Stripe demo
              </span>
            </span>
          </label>
        ))}
      </fieldset>
      <p id="payment-method-help" className="text-sm leading-6 text-neutral-300">
        PayPal and Bitpay are not available in this demo. No real payment will be processed.
      </p>
      {error && (
        <p id="payment-method-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="primary-action">
        Confirm
      </button>
      <Link to="/checkout/quantity" className={secondary}>
        Back to buyer details
      </Link>
    </form>
  );
}

export function CheckoutCardForm({ onValidated }: { onValidated?: () => void } = {}) {
  const { booking } = useBooking();
  const navigate = useNavigate();
  const form = useRef<HTMLFormElement>(null);
  const [card, setCard] = useState<PaymentCard>({ number: '', holder: '', expiry: '', cvv: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof PaymentCard, string>>>({});
  const update = (key: keyof PaymentCard, value: string) => {
    setCard((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next = cardErrors(card);
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() =>
        form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    setCard({ number: '', holder: '', expiry: '', cvv: '' });
    if (onValidated) onValidated();
    else navigate('/checkout/review');
  };
  return (
    <form ref={form} noValidate onSubmit={submit} aria-label="Payment details" className={panel}>
      <div>
        <h1 className="text-2xl font-semibold">Payment details</h1>
        <p className="mt-2 text-sm leading-6 text-neutral-300">
          {booking.method === 'Visa' ? 'Visa card' : 'Card payment via Stripe'} · Demo only
        </p>
      </div>
      <p className="text-sm leading-6 text-neutral-300">
        Use test card 4242 4242 4242 4242, a future expiry date, and any 3 digit security code. Card
        details stay on this page and are cleared when you leave.
      </p>
      <p className="text-sm text-neutral-300">
        All fields are required. This demo supports 16 digit cards.
      </p>
      <div className="grid min-w-0 gap-5 sm:grid-cols-2">
        {(['number', 'holder', 'expiry', 'cvv'] as const).map((key) => {
          const label = {
            number: 'Card number',
            holder: 'Card holder',
            expiry: 'MM/YY',
            cvv: 'CVV',
          }[key];
          const help = {
            number: '16 digits, grouped automatically.',
            holder: 'Name as printed on the card.',
            expiry: 'Month and year, for example 12/29.',
            cvv: '3 or 4 digits on your card.',
          }[key];
          return (
            <div
              key={key}
              className={`min-w-0 ${key === 'number' || key === 'holder' ? 'sm:col-span-2' : ''}`}
            >
              <label htmlFor={`payment-${key}`} className="mb-2 block font-medium">
                {label}
              </label>
              <input
                id={`payment-${key}`}
                required
                type="text"
                inputMode={key === 'holder' ? 'text' : 'numeric'}
                autoComplete={
                  { number: 'cc-number', holder: 'cc-name', expiry: 'cc-exp', cvv: 'cc-csc' }[key]
                }
                spellCheck={false}
                maxLength={{ number: 19, holder: 100, expiry: 5, cvv: 4 }[key]}
                value={card[key]}
                aria-invalid={!!errors[key]}
                aria-describedby={`payment-${key}-help${errors[key] ? ` payment-${key}-error` : ''}`}
                onPaste={(event) => {
                  if (key === 'holder') return;
                  event.preventDefault();
                  const input = event.currentTarget;
                  const start = input.selectionStart || 0;
                  const end = input.selectionEnd || start;
                  const raw =
                    card[key].slice(0, start) +
                    event.clipboardData.getData('text') +
                    card[key].slice(end);
                  const value =
                    key === 'number'
                      ? formatCardNumber(raw)
                      : key === 'expiry'
                        ? formatExpiry(raw)
                        : raw.replace(/\D/g, '').slice(0, 4);
                  update(key, value);
                  requestAnimationFrame(() => input.setSelectionRange(value.length, value.length));
                }}
                onChange={(event) => {
                  const input = event.currentTarget;
                  const raw = input.value;
                  const caret = input.selectionStart || 0;
                  const digitsBefore = raw.slice(0, caret).replace(/\D/g, '').length;
                  const value =
                    key === 'number'
                      ? formatCardNumber(raw)
                      : key === 'expiry'
                        ? formatExpiry(raw)
                        : key === 'cvv'
                          ? raw.replace(/\D/g, '').slice(0, 4)
                          : raw;
                  update(key, value);
                  if (key === 'number' || key === 'expiry')
                    requestAnimationFrame(() => {
                      let position = 0,
                        count = 0;
                      while (position < value.length && count < digitsBefore) {
                        if (/\d/.test(value[position])) count++;
                        position++;
                      }
                      if (position === value.length - 1 && value[position] === '/') position++;
                      input.setSelectionRange(position, position);
                    });
                }}
                onKeyDown={(event) => {
                  const input = event.currentTarget;
                  const position = input.selectionStart || 0;
                  if (
                    (key === 'number' || key === 'expiry') &&
                    event.key === 'Backspace' &&
                    position === input.selectionEnd &&
                    /[ /]/.test(card[key][position - 1] || '_')
                  ) {
                    event.preventDefault();
                    const value = card[key].slice(0, position - 2) + card[key].slice(position);
                    update(key, key === 'number' ? formatCardNumber(value) : formatExpiry(value));
                    requestAnimationFrame(() =>
                      input.setSelectionRange(Math.max(0, position - 2), Math.max(0, position - 2)),
                    );
                  }
                }}
                onBlur={() => {
                  if (card[key])
                    setErrors((previous) => ({ ...previous, [key]: cardErrors(card)[key] }));
                }}
                className="min-h-12 w-full min-w-0 rounded-lg border border-neutral-500 bg-page px-3 py-2 text-base tabular-nums"
              />
              <p id={`payment-${key}-help`} className="mt-2 text-sm text-neutral-300">
                {help}
              </p>
              {errors[key] && (
                <p id={`payment-${key}-error`} role="alert" className="mt-2 text-sm">
                  {errors[key]}
                </p>
              )}
            </div>
          );
        })}
      </div>
      <button type="submit" className="primary-action">
        {onValidated ? 'Save card preview' : 'Review order'}
      </button>
      {!onValidated && (
        <Link to="/checkout/select-card" className={secondary}>
          Change payment method
        </Link>
      )}
    </form>
  );
}
