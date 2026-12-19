import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Locale routing proxy (Next.js 16 renamed middleware to proxy).
 * Redirects unprefixed paths to a locale based on the NEXT_LOCALE
 * cookie, then Accept-Language, then the default locale.
 */
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals and any path with a file extension.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
