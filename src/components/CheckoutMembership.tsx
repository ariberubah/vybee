import { Link } from 'react-router-dom';
import { money, useBooking } from '../state/BookingStore';
import { demoMembershipPolicy, rewardLabel } from '../lib/membership';

export function OrderBenefits() {
  const { booking } = useBooking();
  const benefit = booking.membership;
  if (!benefit) return null;
  return (
    <section
      aria-label="Order benefits"
      className="flex min-w-0 flex-col gap-3 border-t border-divider pt-5"
    >
      <h3 className="font-semibold">Member benefits · Demo</h3>
      <p className="text-sm leading-6 text-neutral-300">
        {benefit.discountPercent}% off tickets: {money(benefit.discountAmount)} saved. Fees and
        taxes are unchanged.
      </p>
      <p>
        {benefit.rewardQuantity} × {rewardLabel(benefit.reward)} · Included
      </p>
      <p className="text-sm leading-6 text-neutral-300">
        {booking.paid
          ? 'Demo entitlement recorded with this order. For a real event, present your ticket at the designated collection desk; collection details must be confirmed by the organizer.'
          : 'One reward per order. The selected reward will be recorded on your ticket when you complete this demo order.'}
      </p>
      <p className="text-sm leading-6 text-neutral-300">
        Simulation only. No real discount, snack or merchandise can be redeemed.
      </p>
    </section>
  );
}

export function CheckoutMembership() {
  const { booking, account, setBooking } = useBooking();
  return (
    <section
      id="membership"
      aria-label="Checkout membership"
      className="flex min-w-0 flex-col gap-3 border-t border-divider pt-5"
    >
      <h2 className="text-lg font-semibold">Guest or member</h2>
      {!account.loggedIn ? (
        <>
          <p className="text-sm leading-6 text-neutral-300">
            Continue as a guest at the standard price, or log in to preview member benefits. Your
            buyer details and seats stay here.
          </p>
          <Link
            to="/login"
            state={{ checkoutReturn: '/checkout/quantity' }}
            className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4"
          >
            Log in for member benefits
          </Link>
        </>
      ) : (
        <>
          <p className="break-words text-sm leading-6 text-neutral-300">
            Signed in as {account.email || 'a demo account'}. Benefits follow this account, even if
            the ticket buyer is someone else.
          </p>
          <p id="member-demo-help" className="text-sm leading-6 text-neutral-300">
            Proposed demo policy: {demoMembershipPolicy.discountPercent}% off ticket prices, plus
            one snack or merch item per order. No real benefits are redeemable.
          </p>
          <label className="flex min-h-12 cursor-pointer items-start gap-3 rounded-lg border border-neutral-500 p-3">
            <input
              type="checkbox"
              className="mt-1 size-5 shrink-0 accent-primary"
              checked={!!booking.memberBenefitsEnabled}
              aria-describedby="member-demo-help"
              disabled={!account.email}
              onChange={(event) =>
                setBooking((previous) => ({
                  ...previous,
                  memberBenefitsEnabled: event.target.checked,
                }))
              }
            />
            <span>Apply demo member benefits</span>
          </label>
          {!account.email && (
            <p className="text-sm leading-6 text-neutral-300">
              <Link
                to="/account/personal-info"
                className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
              >
                Add an account email to preview benefits
              </Link>
            </p>
          )}
          <p role="status" className="sr-only">
            {booking.membership
              ? `Demo member benefits applied. ${money(booking.membership.discountAmount)} ticket discount and one ${rewardLabel(booking.membership.reward)}.`
              : 'Demo member benefits are not applied.'}
          </p>
          {booking.membership && (
            <fieldset className="flex min-w-0 flex-col gap-2">
              <legend className="mb-2 font-medium">Choose your included reward</legend>
              {(['snack', 'merch'] as const).map((reward) => (
                <label
                  key={reward}
                  className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-neutral-500 px-3 py-2"
                >
                  <input
                    type="radio"
                    name="member-reward"
                    value={reward}
                    checked={booking.membership?.reward === reward}
                    onChange={() =>
                      setBooking((previous) => ({ ...previous, memberReward: reward }))
                    }
                    className="size-5 accent-primary"
                  />
                  <span>{rewardLabel(reward)} · 1 per order</span>
                </label>
              ))}
            </fieldset>
          )}
        </>
      )}
    </section>
  );
}
