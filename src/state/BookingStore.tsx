import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
  type ReactNode,
} from 'react';
import { membershipFor, type MembershipSnapshot, type MemberReward } from '../lib/membership';
import type { CatalogEvent } from '../lib/catalog-event';

export interface Booking {
  catalogEvent?: CatalogEvent;
  memberBenefitsEnabled?: boolean;
  memberReward?: MemberReward;
  membership?: MembershipSnapshot;
  buyer?: BuyerDetails;
  together?: boolean;
  event: string;
  eventSlug: string;
  section: string;
  row: string;
  seats: string[];
  quantity: number;
  unitPrice: number;
  fee: number;
  tax: number;
  method: string;
  date: string;
  venue: string;
  touched: boolean;
  paid: boolean;
  refunded?: boolean;
  orderId: string;
}
export interface BuyerDetails {
  name: string;
  email: string;
  phone: string;
}
export interface Account {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  loggedIn: boolean;
  profile?: Record<string, string>;
}
interface Store {
  booking: Booking;
  setBooking: Dispatch<SetStateAction<Booking>>;
  account: Account;
  setAccount: Dispatch<SetStateAction<Account>>;
  resetAccount: () => void;
  readNotificationTitles: string[] | null;
  setReadNotificationTitles: Dispatch<SetStateAction<string[] | null>>;
}
const initialBooking: Booking = {
  event: 'Adele',
  eventSlug: 'adele',
  section: 'VIP',
  row: '7',
  seats: ['07', '08'],
  quantity: 2,
  unitPrice: 55,
  fee: 65,
  tax: 10,
  method: 'Stripe',
  date: 'Tue 30 Sep · 7:30 PM',
  venue: 'Fontainbleau Las Vegas,Nevada,USA',
  touched: false,
  paid: false,
  orderId: 'R123',
};
const initialAccount: Account = {
  name: 'Negar',
  lastName: 'Khosravi',
  email: '',
  phone: '',
  loggedIn: false,
};
const BookingContext = createContext<Store | null>(null);

/** Persist non-sensitive demo identity and booking choices for reload and history navigation. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [readNotificationTitles, setReadNotificationTitles] = useState<string[] | null>(() => {
    try {
      const saved: unknown = JSON.parse(
        sessionStorage.getItem('evenjo-read-notifications') || 'null',
      );
      return Array.isArray(saved) && saved.every((title) => typeof title === 'string')
        ? saved
        : null;
    } catch {
      return null;
    }
  });
  const [savedBooking, setBooking] = useState<Booking>(() => {
    try {
      return { ...initialBooking, ...JSON.parse(sessionStorage.getItem('evenjo-booking') || '{}') };
    } catch {
      return initialBooking;
    }
  });
  const [account, setAccount] = useState<Account>(() => {
    try {
      return { ...initialAccount, ...JSON.parse(sessionStorage.getItem('evenjo-account') || '{}') };
    } catch {
      return initialAccount;
    }
  });
  const booking = savedBooking.paid
    ? savedBooking
    : { ...savedBooking, membership: membershipFor(savedBooking, account) };
  useEffect(() => {
    try {
      sessionStorage.setItem('evenjo-booking', JSON.stringify(booking));
    } catch {
      /* Continue in memory when browser storage is unavailable. */
    }
  }, [savedBooking, account]);
  useEffect(() => {
    try {
      sessionStorage.setItem('evenjo-account', JSON.stringify(account));
    } catch {
      /* Continue in memory when browser storage is unavailable. */
    }
  }, [account]);
  const resetAccount = () => {
    setAccount({ ...initialAccount });
    setBooking((previous) =>
      previous.paid
        ? previous
        : { ...previous, membership: undefined, memberBenefitsEnabled: false },
    );
    setReadNotificationTitles(null);
  };
  useEffect(() => {
    try {
      if (readNotificationTitles)
        sessionStorage.setItem('evenjo-read-notifications', JSON.stringify(readNotificationTitles));
      else sessionStorage.removeItem('evenjo-read-notifications');
    } catch {
      /* Continue in memory when browser storage is unavailable. */
    }
  }, [readNotificationTitles]);
  return (
    <BookingContext.Provider
      value={{
        booking,
        setBooking,
        account,
        setAccount,
        resetAccount,
        readNotificationTitles,
        setReadNotificationTitles,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}
export function useBooking() {
  const value = useContext(BookingContext);
  if (!value) throw new Error('BookingProvider is missing');
  return value;
}
export function totalFor(booking: Booking) {
  return bookingCosts(booking).total;
}
export function bookingCosts(booking: Booking) {
  const tickets = booking.quantity * booking.unitPrice;
  const fees = booking.quantity * booking.fee;
  const taxes = booking.quantity * booking.tax;
  const discount = Math.min(tickets, Math.max(0, booking.membership?.discountAmount || 0));
  return {
    tickets,
    fees,
    taxes,
    discount,
    total: Math.round((tickets + fees + taxes - discount) * 100) / 100,
  };
}
const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
});
export function money(amount: number) {
  return currencyFormatter.format(amount).replace('.00', '');
}
export function slugFor(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
