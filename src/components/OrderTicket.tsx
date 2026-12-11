import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBooking } from '../state/BookingStore';
import { downloadTicket } from '../lib/download';
import { Dialog } from './Dialog';

const TicketCodes = lazy(() =>
  import('./TicketCodes').then((module) => ({ default: module.TicketCodes })),
);
export function OrderTicket() {
  const { booking, account, setBooking } = useBooking();
  const [refund, setRefund] = useState(false);
  return (
    <section className="native-panel flex min-w-0 flex-col gap-6" aria-label="Purchased ticket">
      <h1 className="text-2xl font-semibold">{booking.event}</h1>
      <p>{booking.date}</p>
      <p>{booking.venue}</p>
      <p className="break-words">Order {booking.orderId}</p>
      <p>
        Section {booking.section} · Row {booking.row} · Seats{' '}
        {booking.seats.join(', ') || 'Not selected'}
      </p>
      <Suspense fallback={<p role="status">Preparing ticket QR codes…</p>}>
        <TicketCodes />
      </Suspense>
      {booking.refunded ? (
        <p>This demo order was canceled locally. No money was refunded.</p>
      ) : booking.paid ? (
        <>
          <button
            type="button"
            className="primary-action"
            onClick={() => void downloadTicket(booking, account)}
          >
            Download ticket
          </button>
          <button type="button" className="native-text-button" onClick={() => setRefund(true)}>
            Refund ticket
          </button>
        </>
      ) : (
        <>
          <p>Complete the demo checkout to generate tickets for this order.</p>
          <Link className="primary-action" to="/checkout/quantity">
            Continue checkout
          </Link>
        </>
      )}
      <Link to="/account/tickets" className="native-text-link">
        Back to tickets
      </Link>
      {refund && (
        <Dialog title="Refund ticket?" close={() => setRefund(false)}>
          <p>Cancel this local demo ticket? No real payment or refund will occur.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              className="primary-action"
              onClick={() => {
                setBooking((previous) => ({ ...previous, refunded: true }));
                setRefund(false);
              }}
            >
              Confirm refund
            </button>
            <button
              type="button"
              className="native-outline-button"
              onClick={() => setRefund(false)}
            >
              Keep ticket
            </button>
          </div>
        </Dialog>
      )}
    </section>
  );
}
