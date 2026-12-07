import type { BuyerDetails } from '../state/BookingStore';

export function buyerErrors(buyer?: BuyerDetails): Partial<Record<keyof BuyerDetails, string>> {
  const errors: Partial<Record<keyof BuyerDetails, string>> = {};
  if (!buyer?.name.trim()) errors.name = 'Enter the buyer’s full name.';
  if (!buyer?.email.trim()) errors.email = 'Enter an email address for this order.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyer.email.trim()))
    errors.email = 'Enter a valid email address.';
  return errors;
}
