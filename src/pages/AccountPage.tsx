import { useRef, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { PageShell, useFeedback } from '../components/SiteLayout';
import { FormField } from '../components/FormField';
import { Dialog } from '../components/Dialog';
import { CheckoutCardForm } from '../components/CheckoutPayment';
import { OrderBenefits } from '../components/CheckoutMembership';
import { useBooking, money, totalFor } from '../state/BookingStore';
import content from '../data/site-content.json';
import { OrderTicket } from '../components/OrderTicket';

function Profile() {
  const { account, setAccount } = useBooking();
  const { notify } = useFeedback();
  const defaults = () => ({
    ...account.profile,
    firstname: account.name,
    lastname: account.lastName,
    email: account.email,
    phonenumber: account.phone,
  });
  const [fields, setFields] = useState<Record<string, string>>(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const form = useRef<HTMLFormElement>(null);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    for (const key of ['firstname', 'lastname', 'email'])
      if (!fields[key]?.trim()) next[key] = 'This field is required';
    if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
      next.email = 'Enter a valid email address';
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() =>
        form.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    setAccount((previous) => ({
      ...previous,
      name: fields.firstname.trim(),
      lastName: fields.lastname.trim(),
      email: fields.email.trim(),
      phone: fields.phonenumber || '',
      profile: { ...previous.profile, ...fields },
    }));
    notify('Your personal information has been saved locally.');
  };
  return (
    <form
      ref={form}
      noValidate
      onSubmit={submit}
      aria-label="Personal information"
      className="native-panel"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold">Hey {account.name}!</h1>
        <button
          type="button"
          className="native-text-button"
          onClick={() => form.current?.querySelector('input')?.focus()}
        >
          Edit
        </button>
      </div>
      <div className="native-profile-fields">
        {[
          ['firstname', 'First Name', 'text'],
          ['lastname', 'Last Name', 'text'],
          ['email', 'Email', 'email'],
          ['state', 'State', 'text'],
          ['city', 'City', 'text'],
          ['dateofbirth', 'Date of birth', 'date'],
          ['phonenumber', 'Phone number', 'tel'],
          ['zipcode', 'Zip code', 'text'],
        ].map(([key, label, type]) => (
          <FormField
            key={key}
            label={label}
            value={fields[key] || ''}
            onChange={(value) => {
              setFields((previous) => ({ ...previous, [key]: value }));
              setErrors((previous) => ({ ...previous, [key]: '' }));
            }}
            error={errors[key]}
            type={type}
            autoComplete={
              {
                firstname: 'given-name',
                lastname: 'family-name',
                email: 'email',
                phonenumber: 'tel',
              }[key]
            }
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-4">
        <button type="submit" className="primary-action">
          Save changes
        </button>
        <button
          type="button"
          className="native-outline-button"
          onClick={() => {
            setFields(defaults());
            setErrors({});
          }}
        >
          Discard
        </button>
      </div>
    </form>
  );
}
function Tickets() {
  const { booking } = useBooking();
  const [parameters, setParameters] = useSearchParams();
  const tab = parameters.get('tab') || 'all';
  const [sort, setSort] = useState('Newest first');
  const visible =
    parameters.get('state') !== 'empty' &&
    (tab === 'all' ||
      (tab === 'completed' && booking.paid && !booking.refunded) ||
      (tab === 'canceled' && booking.refunded) ||
      (tab === 'pending' && !booking.paid));
  return (
    <section className="native-panel">
      <h1 className="text-3xl font-semibold">Your tickets</h1>
      <div className="native-account-tabs">
        {['All', 'Pending', 'Canceled', 'Completed'].map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={tab === label.toLowerCase()}
            onClick={() => setParameters(label === 'All' ? {} : { tab: label.toLowerCase() })}
          >
            {label}
          </button>
        ))}
        <label className="ml-auto">
          Sort by
          <select
            aria-label="Sort tickets"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="native-select"
          >
            {['Newest first', 'Oldest first', 'Highest amount', 'Lowest amount'].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
      </div>
      {visible ? (
        <article className="native-ticket-row">
          <div className="flex flex-wrap justify-between gap-3">
            <h2 className="text-xl font-semibold">
              {booking.event}
              {booking.paid ? '' : ' · Sample order'}
            </h2>
            <span>
              {booking.refunded ? 'Canceled' : booking.paid ? 'Completed' : 'Demo preview'}
            </span>
          </div>
          <p className="mt-3 break-words text-sm text-neutral-300">{booking.orderId}</p>
          <div className="mt-6 flex flex-wrap justify-between gap-4">
            <p>Order date · {booking.date}</p>
            <p>
              Total {booking.paid ? 'paid' : '(sample)'} {money(totalFor(booking))}
            </p>
            <p>{booking.quantity} tickets</p>
            <Link to="/account/tickets/purchased" className="native-text-link">
              Ticket Details
            </Link>
          </div>
          {booking.paid && (
            <div className="mt-5">
              <OrderBenefits />
            </div>
          )}
        </article>
      ) : (
        <div className="native-empty-inline">
          <p>No tickets in this view.</p>
          <Link className="native-text-link" to="/events">
            Browse events
          </Link>
        </div>
      )}
    </section>
  );
}
function Notifications() {
  const { readNotificationTitles, setReadNotificationTitles } = useBooking();
  const [parameters, setParameters] = useSearchParams();
  const { showMessage, notify } = useFeedback();
  const tab = parameters.get('tab') || 'all';
  const read =
    readNotificationTitles ||
    content.notifications.filter((item) => item.read).map((item) => item.title);
  const all = content.notifications;
  const visible =
    parameters.get('state') === 'empty'
      ? []
      : all.filter((item) =>
          tab === 'read'
            ? read.includes(item.title)
            : tab === 'unread'
              ? !read.includes(item.title)
              : true,
        );
  return (
    <section className="native-panel">
      <h1 className="text-3xl font-semibold">Notifications</h1>
      <p className="mt-3 text-sm text-neutral-300">Sample messages for this local demo.</p>
      <div className="native-account-tabs">
        {['All', 'Unread', 'Read'].map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={tab === label.toLowerCase()}
            onClick={() => setParameters(label === 'All' ? {} : { tab: label.toLowerCase() })}
          >
            {label} (
            {label === 'All'
              ? all.length
              : label === 'Read'
                ? read.length
                : all.length - read.length}
            )
          </button>
        ))}
        <button
          type="button"
          className="native-text-button ml-auto"
          onClick={() => {
            setReadNotificationTitles(all.map((item) => item.title));
            setParameters({ tab: 'read' });
            notify('All notifications marked as read locally.');
          }}
        >
          Mark All as Read
        </button>
      </div>
      <div className="flex flex-col gap-4">
        {visible.map((item) => (
          <button
            key={item.title}
            type="button"
            className="native-notification"
            aria-label={`Open notification: ${item.title}`}
            onClick={() => {
              setReadNotificationTitles([...new Set([...read, item.title])]);
              showMessage(item.title, item.body);
            }}
          >
            <span className="flex flex-wrap justify-between gap-3">
              <strong>{item.title}</strong>
              <span className="text-sm text-neutral-300">
                {read.includes(item.title) ? 'Read' : 'Unread'}
              </span>
            </span>
            <span className="native-notification-preview">{item.body}</span>
            <span className="mt-3 block text-xs text-neutral-300">
              {item.time} · Sample message
            </span>
          </button>
        ))}
        {!visible.length && (
          <p className="native-empty-inline">
            {tab === 'unread'
              ? 'All notifications have been read. New notifications will appear here.'
              : 'No notifications in this view.'}
          </p>
        )}
      </div>
    </section>
  );
}
function Settings() {
  const { account, setAccount, resetAccount } = useBooking();
  const { notify } = useFeedback();
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);
  const choices = [
    ['offers', 'Exclusive offers', 'Preview event offers and member updates.'],
    [
      'availability',
      'Ticket availability alerts',
      'Preview availability notifications for sample events.',
    ],
    ['email', 'Email notifications', 'Store your local email notification preference.'],
    ['push', 'Push notifications', 'Store your local push notification preference.'],
    [
      'recommendations',
      'Event recommendations',
      'Store your local event recommendation preference.',
    ],
  ];
  return (
    <section className="native-panel">
      <h1 className="text-3xl font-semibold">Settings</h1>
      <p className="mt-3 text-neutral-300">
        Preferences stay in this browser session. This demo does not send notifications.
      </p>
      <div className="mt-7 flex flex-col gap-6">
        {choices.map(([key, label, description]) => {
          const checked = account.profile?.[`setting-${key}`] !== 'false';
          return (
            <div
              key={key}
              className="flex items-start justify-between gap-4 border-b border-divider pb-5"
            >
              <div>
                <h2 className="font-semibold">{label}</h2>
                <p className="mt-2 text-sm text-neutral-300">{description}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-label={label}
                aria-checked={checked}
                className="native-switch"
                onClick={() =>
                  setAccount((previous) => ({
                    ...previous,
                    profile: { ...previous.profile, [`setting-${key}`]: String(!checked) },
                  }))
                }
              >
                <span />
              </button>
            </div>
          );
        })}
      </div>
      <label className="native-field mt-6">
        Language
        <select className="native-select" aria-label="Language" defaultValue="English">
          <option>English</option>
        </select>
      </label>
      <div className="mt-10 border-t border-divider pt-6">
        <h2 className="text-xl font-semibold">Delete local account</h2>
        <p className="mt-3 text-sm text-neutral-300">
          Clear your local profile and account preferences from this browser session.
        </p>
        <button
          type="button"
          className="native-outline-button mt-4"
          onClick={() => setDeleting(true)}
        >
          Delete account
        </button>
      </div>
      {deleting && (
        <Dialog title="Delete account?" close={() => setDeleting(false)}>
          <p>Your local account details will be cleared.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              className="primary-action"
              onClick={() => {
                resetAccount();
                setDeleting(false);
                navigate('/');
                notify('Your local account has been deleted.');
              }}
            >
              Delete account
            </button>
            <button
              type="button"
              className="native-outline-button"
              onClick={() => setDeleting(false)}
            >
              Cancel
            </button>
          </div>
        </Dialog>
      )}
    </section>
  );
}
export function AccountPage() {
  const { pathname } = useLocation();
  const [adding, setAdding] = useState(false);
  const [cardPreview, setCardPreview] = useState(false);
  const { notify } = useFeedback();
  const title = pathname.includes('personal-info')
    ? 'Personal info'
    : pathname.includes('notifications')
      ? 'Notification'
      : pathname.includes('settings')
        ? 'Setting'
        : pathname.includes('payment-methods')
          ? 'Payment'
          : 'Tickets';
  return (
    <PageShell title={title}>
      <div className="native-account-content">
        {title === 'Personal info' ? (
          <Profile />
        ) : title === 'Notification' ? (
          <Notifications />
        ) : title === 'Setting' ? (
          <Settings />
        ) : title === 'Payment' ? (
          <section className="native-panel">
            <h1 className="text-3xl font-semibold">Payment methods</h1>
            <p className="mt-4 text-neutral-300">
              No card details are saved. Enter a test card during checkout to preview payment.
            </p>
            {cardPreview && (
              <p className="mt-4">
                Demo card preview added. Entered card details were cleared and were not saved.
              </p>
            )}
            <button
              type="button"
              className="primary-action mt-6"
              onClick={() => setAdding((value) => !value)}
            >
              {adding ? 'Close card form' : 'Add payment method'}
            </button>
            {adding && (
              <div className="mt-6">
                <CheckoutCardForm
                  onValidated={() => {
                    setAdding(false);
                    setCardPreview(true);
                    notify('Demo card preview added. No card details were saved.');
                  }}
                />
              </div>
            )}
          </section>
        ) : pathname.endsWith('/purchased') ? (
          <OrderTicket />
        ) : (
          <Tickets />
        )}
      </div>
    </PageShell>
  );
}
