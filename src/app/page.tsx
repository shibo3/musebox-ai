import { redirect } from "next/navigation";

/**
 * Legacy unprefixed homepage. src/proxy.ts normally redirects "/"
 * to a locale before this renders; this is the fallback so the
 * route never renders without a locale layout.
 */
export default function LegacyHomePage() {
  redirect("/en");
}
