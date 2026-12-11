import { useMemo } from 'react';
import { useBooking } from '../state/BookingStore';
import { ticketCodes } from '../lib/ticket-qr';
import { OrderBenefits } from './CheckoutMembership';

export function TicketCodes() {
  const { booking } = useBooking();
  const { paid, refunded, orderId, eventSlug, section, row, seats } = booking;
  const codes = useMemo(
    () => ticketCodes({ paid, refunded, orderId, eventSlug, section, row, seats }),
    [paid, refunded, orderId, eventSlug, section, row, seats],
  );
  return (
    <section
      aria-label="Ticket QR codes"
      className="flex min-w-0 flex-col gap-4 border-t border-divider pt-5"
    >
      <h2 className="text-xl font-semibold">Ticket QR codes</h2>
      {codes.length ? (
        <>
          <p className="text-sm leading-6 text-neutral-300">
            One QR code per seat. Demo reference only; not valid for venue entry.
          </p>
          <ul className="flex min-w-0 flex-wrap gap-5">
            {codes.map((code) => (
              <li key={code.seat} className="flex min-w-0 max-w-full flex-col gap-2">
                <div
                  className="w-[216px] max-w-full [&_svg]:h-auto [&_svg]:w-full"
                  dangerouslySetInnerHTML={{ __html: code.svg }}
                />
                <p className="font-medium">
                  Seat {code.seat} · Row {booking.row}
                </p>
                <p className="text-sm text-neutral-300">Section {booking.section}</p>
              </li>
            ))}
          </ul>
          <p className="break-all text-sm text-neutral-300">Order {booking.orderId}</p>
          <OrderBenefits />
        </>
      ) : (
        <p className="text-sm text-neutral-300">
          {booking.refunded
            ? 'This demo ticket was canceled. Its QR codes are no longer shown.'
            : 'Complete the demo order to generate your ticket QR codes.'}
        </p>
      )}
    </section>
  );
}
