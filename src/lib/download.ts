import type { Account, Booking } from '../state/BookingStore';
import { bookingCosts, money, totalFor } from '../state/BookingStore';
import { rewardLabel } from './membership';
import brandLogo from '../../public/assets/logo/vybee-logo.svg?raw';

const safe = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
export async function downloadTicket(booking: Booking, account: Account) {
  if (!booking.paid || booking.refunded) return;
  const { ticketCodes } = await import('./ticket-qr');
  const buyerName =
    booking.buyer?.name || (account.loggedIn ? `${account.name} ${account.lastName}` : 'Guest');
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vybee ticket ${safe(booking.orderId)}</title>
<style>body{font:16px Arial,sans-serif;max-width:650px;margin:48px auto;padding:28px;background:#0d0d0d;color:white;border:2px solid #a284dc;border-radius:20px;overflow-wrap:anywhere}h1{margin:0}h1 svg{display:block;width:180px;height:60px;max-width:100%}dt{color:#d4d4d4;margin-top:20px}dd{margin:6px 0 0;font-size:20px}small{display:block;margin-top:36px;color:#d4d4d4}@media print{body{background:white;color:black}dt,small{color:#444}}</style>
<h1 aria-label="Vybee">${brandLogo}</h1><h2>${safe(booking.event)}: Purchased ticket</h2><dl>
<dt>Order Tracking Code</dt><dd>${safe(booking.orderId)}</dd>
<dt>Event Date</dt><dd>${safe(booking.date)}</dd>
<dt>Location</dt><dd>${safe(booking.venue)}</dd>
<dt>Selected Seat</dt><dd>Section ${safe(booking.section)} · Row ${safe(booking.row)} · Seats ${safe(booking.seats.join(', '))}</dd>
<dt>Ticket count</dt><dd>${booking.quantity} tickets</dd>
<dt>Buyer</dt><dd>${safe(buyerName)}</dd>
<dt>Tickets</dt><dd>${money(bookingCosts(booking).tickets)}</dd>
<dt>Service fees</dt><dd>${money(bookingCosts(booking).fees)}</dd>
<dt>Taxes</dt><dd>${money(bookingCosts(booking).taxes)}</dd>
${booking.membership ? `<dt>Member discount · Demo (${booking.membership.discountPercent}%)</dt><dd>−${money(bookingCosts(booking).discount)}</dd><dt>Included reward · Demo</dt><dd>${booking.membership.rewardQuantity} × ${safe(rewardLabel(booking.membership.reward))}</dd><dd>Demo entitlement recorded with this order. No real reward can be redeemed. Collection instructions must be confirmed by the organizer for a real event.</dd>` : ''}
<dt>Total paid</dt><dd>${money(totalFor(booking))}</dd>
<dt>Payment method</dt><dd>${safe(['Stripe', 'Visa'].includes(booking.method) ? 'Credit or debit card' : booking.method)}</dd></dl>
<section aria-label="Ticket QR codes"><h2>Ticket QR codes</h2><div style="display:flex;flex-wrap:wrap;gap:24px">${ticketCodes(
    booking,
  )
    .map(
      (code) =>
        `<figure style="margin:0;max-width:100%">${code.svg}<figcaption>Seat ${safe(code.seat)} · Row ${safe(booking.row)} · Section ${safe(booking.section)}</figcaption></figure>`,
    )
    .join('')}</div></section>
<small>Local demonstration ticket. QR codes are demo references, not valid for venue entry. No real payment was processed. This file is available offline and can be printed.</small></html>`;
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `vybee-ticket-${booking.orderId}.html`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
