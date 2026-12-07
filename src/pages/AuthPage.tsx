import { useRef, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useBooking } from '../state/BookingStore';
import { FormField } from '../components/FormField';
import { useFeedback } from '../components/SiteLayout';

export function authTitle(path: string) {
  if (path.includes('/verify')) return 'Verification code';
  if (path === '/reset-password/done') return 'Password reset complete';
  if (path === '/reset-password') return 'Reset password';
  if (path.startsWith('/forgot-password')) return 'Forgot password';
  return path.startsWith('/signup') ? 'Sign up' : 'Log in';
}
export function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { account, setAccount } = useBooking();
  const { notify } = useFeedback();
  const path = location.pathname;
  const signup = path.startsWith('/signup');
  const verify = path.includes('/verify');
  const forgot = path.startsWith('/forgot-password');
  const reset = path === '/reset-password';
  const done = path === '/reset-password/done';
  const phone = path.endsWith('/phone');
  const [fields, setFields] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [country, setCountry] = useState('+1');
  const form = useRef<HTMLFormElement>(null);
  const change = (key: string, value: string) => {
    setFields((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: '' }));
  };
  const go = (to: string) => navigate(to, { replace: true, state: location.state });
  const destination =
    location.state?.checkoutReturn === '/checkout/quantity'
      ? '/checkout/quantity'
      : '/account/personal-info';
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (verify) {
      if (otp.join('') !== '123456') next.otp = 'Enter the 6-digit demo code: 123456';
    } else {
      const needed = reset
        ? ['newPassword', 'confirmPassword']
        : signup
          ? ['name', 'lastName', phone ? 'phone' : 'email', 'password']
          : forgot
            ? [phone ? 'phone' : 'email']
            : [phone ? 'phone' : 'email', 'password'];
      const labels: Record<string, string> = {
        name: 'Name',
        lastName: 'Last name',
        email: 'Email',
        phone: 'Phone number',
        password: 'Password',
        newPassword: 'New Password',
        confirmPassword: 'Re-enter New Password',
      };
      for (const key of needed) {
        const value = fields[key]?.trim() || '';
        if (!value) next[key] = `${labels[key]} is required`;
        else if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          next[key] = 'Enter a valid email address';
        else if (key === 'phone' && value.replace(/\D/g, '').length < 7)
          next[key] = 'Enter a valid phone number';
        else if (/password/i.test(key) && value.length < 8) next[key] = 'Use at least 8 characters';
      }
      if (reset && fields.newPassword !== fields.confirmPassword)
        next.confirmPassword = 'Passwords must match';
    }
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() =>
        form.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    if (reset) {
      setFields({});
      go('/reset-password/done');
      return;
    }
    if (forgot) {
      setFields({});
      go(`/verify/${phone ? 'phone' : 'email'}?state=inactive`);
      return;
    }
    if (verify) {
      if (signup) {
        setAccount((previous) => ({ ...previous, loggedIn: true }));
        navigate(destination);
      } else go('/reset-password');
      return;
    }
    setAccount((previous) => ({
      ...previous,
      name: fields.name || previous.name,
      lastName: fields.lastName || previous.lastName,
      email: phone ? previous.email : fields.email || previous.email,
      phone: phone ? `${country} ${fields.phone.trim()}` : previous.phone,
      loggedIn: !signup,
    }));
    setFields({});
    if (signup) go(`/signup/verify/${phone ? 'phone' : 'email'}?state=inactive`);
    else navigate(destination);
  };
  const field = (key: string, label: string, type = 'text', autoComplete?: string) => (
    <FormField
      key={key}
      label={label}
      value={fields[key] || ''}
      onChange={(value) => change(key, value)}
      error={errors[key]}
      type={type}
      autoComplete={autoComplete}
      required
    />
  );
  return (
    <div className="design-page native-auth" data-frame={`auth-${path}`}>
      <form
        ref={form}
        noValidate
        onSubmit={submit}
        className="auth-form-content"
        aria-label={authTitle(path)}
      >
        {done ? (
          <>
            <p>Your password reset is complete in this local demo. No password is stored.</p>
            <Link className="primary-action" to="/login" replace state={location.state}>
              Log in
            </Link>
          </>
        ) : verify ? (
          <>
            <p>Enter the 6-digit demo verification code. No email or SMS has been sent.</p>
            <div className="native-otp" role="group" aria-label="Verification code">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? 'one-time-code' : 'off'}
                  maxLength={1}
                  aria-label={`Verification digit ${index + 1}`}
                  aria-invalid={!!errors.otp}
                  aria-describedby={errors.otp ? 'otp-error' : undefined}
                  value={digit}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(-1);
                    setOtp((previous) => previous.map((item, i) => (i === index ? value : item)));
                    setErrors({});
                    if (value) (e.target.nextElementSibling as HTMLInputElement | null)?.focus();
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !digit)
                      (e.currentTarget.previousElementSibling as HTMLInputElement | null)?.focus();
                  }}
                  onPaste={(e) => {
                    e.preventDefault();
                    const digits = e.clipboardData
                      .getData('text')
                      .replace(/\D/g, '')
                      .slice(0, 6)
                      .split('');
                    setOtp(Array.from({ length: 6 }, (_, i) => digits[i] || ''));
                    setErrors({});
                  }}
                />
              ))}
            </div>
            {errors.otp && (
              <p id="otp-error" role="alert">
                {errors.otp}
              </p>
            )}
            <button type="submit" className="primary-action">
              Confirm
            </button>
            <button
              type="button"
              className="native-text-button"
              onClick={() => notify('Demo verification code: 123456. No email or SMS was sent.')}
            >
              Resend code
            </button>
          </>
        ) : reset ? (
          <>
            <p>Choose a new password for this demonstration.</p>
            {field('newPassword', 'New Password', 'password', 'new-password')}
            {field('confirmPassword', 'Re-enter New Password', 'password', 'new-password')}
            <button type="submit" className="primary-action">
              Reset password
            </button>
          </>
        ) : (
          <>
            <p className="auth-instructions">
              {forgot
                ? 'Choose where to receive your demo verification code.'
                : signup
                  ? 'Create a local demo account to preview member benefits.'
                  : 'Log in to your local demo account.'}
            </p>
            <div className="auth-methods">
              {['Email', 'Phone number'].map((label, index) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={phone ? index === 1 : index === 0}
                  onClick={() =>
                    go(
                      `${forgot ? '/forgot-password' : signup ? '/signup' : '/login'}${index === 1 ? '/phone' : forgot ? '/email' : ''}`,
                    )
                  }
                >
                  {label}
                </button>
              ))}
            </div>
            {signup && (
              <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                {field('name', 'Name', 'text', 'given-name')}
                {field('lastName', 'Last name', 'text', 'family-name')}
              </div>
            )}
            {phone ? (
              <div className="native-phone">
                <label>
                  Country code
                  <select
                    aria-label="Country code"
                    value={country}
                    onChange={(event) => setCountry(event.target.value)}
                  >
                    <option>+1</option>
                    <option>+62</option>
                    <option>+44</option>
                    <option>+49</option>
                  </select>
                </label>
                {field('phone', 'Phone number', 'tel', 'tel-national')}
              </div>
            ) : (
              field('email', 'Email', 'email', 'email')
            )}
            {!forgot &&
              field(
                'password',
                'Password',
                'password',
                signup ? 'new-password' : 'current-password',
              )}
            {!forgot && !signup && (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-neutral-300">This browser session only</p>
                <Link
                  className="native-text-link"
                  to={`/forgot-password/${phone ? 'phone' : 'email'}`}
                  replace
                  state={location.state}
                >
                  Forgot password?
                </Link>
              </div>
            )}
            <button type="submit" className="primary-action">
              {forgot ? 'Get verification code' : signup ? 'Sign up' : 'Log in'}
            </button>
            {!forgot && (
              <>
                <p className="text-center text-sm text-neutral-300">
                  {signup ? 'Already have an account?' : 'New to Vybee?'}{' '}
                  <Link
                    className="native-text-link"
                    to={signup ? '/login' : '/signup'}
                    replace
                    state={location.state}
                  >
                    {signup ? 'Sign in' : 'Create account'}
                  </Link>
                </p>
                <div className="native-social">
                  <button
                    type="button"
                    className="native-outline-button"
                    onClick={() => {
                      go('/login');
                      notify(
                        'Use the local email or phone login form. Google sign-in is not connected.',
                      );
                    }}
                  >
                    Continue with Google
                  </button>
                  <button
                    type="button"
                    className="native-outline-button"
                    onClick={() => {
                      go('/login');
                      notify(
                        'Use the local email or phone login form. Apple sign-in is not connected.',
                      );
                    }}
                  >
                    Continue with Apple
                  </button>
                </div>
              </>
            )}
            {forgot && (
              <Link className="native-text-link" to="/login" replace state={location.state}>
                Back to login
              </Link>
            )}
          </>
        )}
      </form>
      {account.loggedIn && (
        <p className="mt-4 text-sm text-neutral-300">
          Current account: {account.email || account.phone}
        </p>
      )}
    </div>
  );
}
