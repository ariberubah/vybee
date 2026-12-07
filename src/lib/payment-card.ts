export const cardDigits = (value: string) => value.replace(/\D/g, '').slice(0, 16);
export const formatCardNumber = (value: string) =>
  cardDigits(value)
    .match(/.{1,4}/g)
    ?.join(' ') || '';
export function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  return digits.length >= 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}
export interface PaymentCard {
  number: string;
  holder: string;
  expiry: string;
  cvv: string;
}
export function cardErrors(card: PaymentCard, now = new Date()) {
  const errors: Partial<Record<keyof PaymentCard, string>> = {};
  const digits = cardDigits(card.number);
  let sum = 0;
  for (let index = digits.length - 1; index >= 0; index--) {
    let digit = Number(digits[index]);
    if ((digits.length - 1 - index) % 2) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  if (digits.length !== 16) errors.number = 'Enter all 16 digits of your card number.';
  else if (sum === 0 || sum % 10 !== 0) errors.number = 'Check your card number and try again.';
  if (!card.holder.trim()) errors.holder = 'Enter the name shown on the card.';
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry))
    errors.expiry = 'Enter a valid expiry date in MM/YY format.';
  else {
    const [month, year] = card.expiry.split('/').map(Number);
    if (new Date(2000 + year, month, 1) <= now)
      errors.expiry = 'This card has expired. Use another card.';
  }
  if (!/^\d{3,4}$/.test(card.cvv)) errors.cvv = 'Enter the 3 or 4 digit security code.';
  return errors;
}
