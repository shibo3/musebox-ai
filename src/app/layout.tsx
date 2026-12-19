import type { ReactNode } from "react";

/**
 * Pass-through root layout.
 *
 * The real root layout (html/body, fonts, header, footer) lives in
 * app/[locale]/layout.tsx so <html lang> matches the URL locale.
 * This file only exists so Next.js has a root layout above the
 * locale segment; unprefixed paths are redirected by src/proxy.ts.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
