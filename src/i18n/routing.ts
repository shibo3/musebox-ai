import { defineRouting } from "next-intl/routing";

/**
 * Locales for MUSEBOX AI (Phase 1).
 *
 * English is the default (overseas-first); zh-CN is the second UI
 * language. `localePrefix: "always"` keeps both explicit in the URL
 * (/en/..., /zh-CN/...) so links are unambiguous and shareable.
 */
export const routing = defineRouting({
  locales: ["en", "zh-CN"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];
