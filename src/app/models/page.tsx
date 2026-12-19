import { redirect } from "next/navigation";
import { Suspense } from "react";

/**
 * Legacy unprefixed models page. src/proxy.ts normally redirects
 * "/models" to a locale before this renders; this fallback keeps
 * the ?kind= filter intact if it ever runs.
 */
async function LegacyRedirect({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<never> {
  const kind = (await searchParams).kind;
  redirect(
    kind === "image" || kind === "video"
      ? `/en/models?kind=${kind}`
      : "/en/models",
  );
}

export default function LegacyModelsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <Suspense fallback={null}>
      <LegacyRedirect searchParams={searchParams} />
    </Suspense>
  );
}
