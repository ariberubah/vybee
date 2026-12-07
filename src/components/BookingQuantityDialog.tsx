import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useBooking } from '../state/BookingStore';
import { Dialog } from './Dialog';

export function BookingQuantityDialog() {
  const { booking, setBooking } = useBooking();
  const location = useLocation();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(Math.max(1, Math.min(5, booking.quantity)));
  const close = () => {
    const parameters = new URLSearchParams(location.search);
    parameters.delete('state');
    const search = parameters.toString();
    navigate(`${location.pathname}${search ? `?${search}` : ''}`, { replace: true });
  };
  return (
    <Dialog
      title="How many tickets?"
      close={close}
      className="local-dialog booking-quantity-dialog"
    >
      <p id="quantity-help">Choose your group size before selecting a section or seats.</p>
      <div className="my-6 border-y border-divider py-5">
        <h3 className="text-lg font-semibold text-white">{booking.event}</h3>
        <p className="mt-1">{booking.date}</p>
        <p className="mt-1">{booking.venue}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <h3 id="quantity-label" className="font-semibold">
            Tickets
          </h3>
          <p className="mt-1 text-sm!">1 to 5 per booking</p>
        </div>
        <div
          role="group"
          aria-labelledby="quantity-label"
          aria-describedby="quantity-help"
          className="flex items-center gap-4"
        >
          <button
            type="button"
            className="quantity-step"
            aria-label="Decrease ticket quantity"
            disabled={quantity === 1}
            onClick={() => setQuantity((value) => value - 1)}
          >
            <span aria-hidden="true">−</span>
          </button>
          <output
            aria-live="polite"
            aria-atomic="true"
            className="min-w-10 text-center text-3xl font-semibold tabular-nums"
          >
            <span className="sr-only">Tickets: </span>
            {quantity}
          </output>
          <button
            type="button"
            className="quantity-step"
            aria-label="Increase ticket quantity"
            disabled={quantity === 5}
            onClick={() => setQuantity((value) => value + 1)}
          >
            <span aria-hidden="true">+</span>
          </button>
        </div>
      </div>
      <button
        type="button"
        className="primary-action w-full font-semibold"
        onClick={() => {
          setBooking((previous) => ({
            ...previous,
            quantity,
            seats: previous.touched ? previous.seats.slice(0, quantity) : [],
            touched: true,
          }));
          close();
        }}
      >
        Continue with {quantity} {quantity === 1 ? 'ticket' : 'tickets'}
      </button>
    </Dialog>
  );
}
