export function isAuthRoute(pathname: string) {
  return /^\/(login|signup|forgot-password|verify|reset-password)(\/|$)/.test(pathname);
}
