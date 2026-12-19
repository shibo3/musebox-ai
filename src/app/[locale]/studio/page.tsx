import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { StudioClient } from "./studio-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return {
    title: t("studioTitle"),
    description: t("studioDescription"),
    alternates: {
      languages: { en: "/studio", "zh-CN": "/zh-CN/studio" },
    },
  };
}

/**
 * Image studio, Phase 2: the real interface with mock generation.
 * No provider adapter exists until Phase 4, so outputs are labelled
 * placeholders instead of pretending to be model results.
 */
export default async function StudioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Studio");

  return (
    <section className="container-page py-10 sm:py-14">
      <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
        {t("eyebrow")}
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {t("headline")}
      </h1>
      <p className="mt-3 flex max-w-2xl items-start gap-2 text-[15px] leading-relaxed text-muted-foreground">
        <span
          aria-hidden
          className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
        />
        {t("mockNote")}
      </p>

      <div className="mt-10">
        <StudioClient />
      </div>
    </section>
  );
}
