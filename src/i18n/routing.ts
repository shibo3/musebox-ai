import { defineRouting } from "next-intl/routing";

/**
 * Locales for MUSEBOX AI (Phase 1).
 *
 * English is the default (overseas-first) and stays unprefixed
 * (/, /models); zh-CN carries its prefix (/zh-CN/...). Owner
 * decision 2026-12-19.
 */
export const routing = defineRouting({
  locales: ["en", "zh-CN"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
