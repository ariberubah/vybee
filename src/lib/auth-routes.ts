export function isAuthRoute(pathname: string) {
  return /^\/(login|signup|forgot-password|verify|reset-password)(\/|$)/.test(pathname);
}

export function authDialogHeight(path: string) {
  if (path.endsWith('/done')) return 320;
  if (path.includes('/verify')) return 480;
  if (path.startsWith('/reset-password')) return 520;
  if (path.startsWith('/forgot-password')) return 560;
  if (path.startsWith('/signup')) return 740;
  return 800;
}

export function authTitle(path: string) {
  if (path.includes('/verify')) return 'Verification code';
  if (path === '/reset-password/done') return 'Password reset complete';
  if (path === '/reset-password') return 'Reset password';
  if (path.startsWith('/forgot-password')) return 'Forgot password';
  return path.startsWith('/signup') ? 'Sign up' : 'Log in';
}
