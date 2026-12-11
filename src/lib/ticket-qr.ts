import QRCode from 'qrcode';
import type { Booking } from '../state/BookingStore';

export function ticketCodes(
  booking: Pick<
    Booking,
    'paid' | 'refunded' | 'orderId' | 'eventSlug' | 'section' | 'row' | 'seats'
  >,
) {
  if (!booking.paid || booking.refunded) return [];
  return booking.seats.map((seat) => {
    const payload = `vybee:demo:${booking.orderId}:${booking.eventSlug}:${booking.section}:${booking.row}:${seat}`;
    const { modules } = QRCode.create(payload, { errorCorrectionLevel: 'M' });
    const size = modules.size + 8;
    let path = '';
    for (let row = 0; row < modules.size; row++)
      for (let column = 0; column < modules.size; column++) {
        if (modules.data[row * modules.size + column]) path += `M${column + 4} ${row + 4}h1v1h-1z`;
      }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="216" height="216" role="img" aria-label="Demo ticket QR code" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="white"/><path d="${path}" fill="black"/></svg>`;
    return { seat, payload, svg };
  });
}
