import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CheckoutBuyerForm, CheckoutReview, CheckoutSummary } from '../components/CheckoutDetails';
import { CheckoutCardForm, CheckoutPaymentMethod } from '../components/CheckoutPayment';
import { PageShell } from '../components/SiteLayout';
import { useBooking } from '../state/BookingStore';
import { buyerErrors } from '../lib/buyer';
import { membershipFor } from '../lib/membership';
import { OrderTicket } from '../components/OrderTicket';

export function CheckoutPage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { booking, account, setBooking } = useBooking();
  const step = pathname.split('/').pop();
  const pay = () => {
    if (
      Object.keys(buyerErrors(booking.buyer)).length ||
      booking.seats.length !== booking.quantity
    ) {
      navigate('/checkout/quantity');
      return;
    }
    setBooking((previous) => ({
      ...previous,
      membership: membershipFor(previous, account),
      paid: true,
      refunded: false,
      orderId: `EV-${crypto.randomUUID()}`,
    }));
    navigate('/checkout/success');
  };
  const title =
    step === 'quantity'
      ? 'Buyer details'
      : step === 'select-card'
        ? 'Payment method'
        : step === 'card'
          ? 'Payment details'
          : step === 'review'
            ? 'Review your order'
            : step === 'success'
              ? 'Demo order complete'
              : 'Your order';
  return (
    <PageShell title={title}>
      <div className="native-checkout page-gutter">
        <nav className="native-checkout-steps" aria-label="Checkout steps">
          <Link to="/checkout/quantity" aria-current={step === 'quantity' ? 'step' : undefined}>
            Buyer details
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to="/checkout/select-card"
            aria-current={['select-card', 'card'].includes(step || '') ? 'step' : undefined}
          >
            Payment
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/checkout/review" aria-current={step === 'review' ? 'step' : undefined}>
            Review
          </Link>
        </nav>
        <div className="native-checkout-grid">
          <div className="min-w-0">
            {step === 'locked-price' ? (
              <section className="native-panel flex flex-col gap-5">
                <h1 className="text-2xl font-semibold">Your selected tickets</h1>
                <p>Your seat choices and prices are saved in this browser session.</p>
                <p>No real seats are reserved and no payment will be processed.</p>
                <button
                  type="button"
                  className="primary-action"
                  onClick={() => navigate('/checkout/quantity')}
                >
                  Start
                </button>
                <Link to={`/booking/${booking.eventSlug}/seats`} className="native-text-link">
                  Change seats
                </Link>
              </section>
            ) : step === 'quantity' ? (
              <CheckoutBuyerForm />
            ) : step === 'select-card' ? (
              <CheckoutPaymentMethod />
            ) : step === 'card' ? (
              <CheckoutCardForm />
            ) : step === 'review' ? (
              <CheckoutReview pay={pay} />
            ) : (
              <section className="flex min-w-0 flex-col gap-6">
                <div className="native-panel">
                  <h1 className="text-3xl font-semibold">
                    {booking.paid ? 'Demo order complete' : 'No completed order yet'}
                  </h1>
                  <p className="mt-4">
                    {booking.buyer
                      ? `Booked for ${booking.buyer.name}.`
                      : 'Complete checkout to generate your demo ticket.'}
                  </p>
                  <p className="mt-3 text-neutral-300">
                    No real payment was processed and no ticket email was sent.
                  </p>
                </div>
                <OrderTicket />
              </section>
            )}
          </div>
          <CheckoutSummary readOnly={step === 'success'} />
        </div>
      </div>
    </PageShell>
  );
}
