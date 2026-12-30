export const isPathActive = (pathname: string, base: string) =>
  pathname === base || pathname.startsWith(`${base}/`);
