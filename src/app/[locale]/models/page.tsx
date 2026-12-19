import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { catalogueModels, type CatalogueModel } from "@/data/models";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * Models page, Phase 1: the full static catalogue.
 *
 * Data comes from src/data/models.ts and every entry is honestly
 * "planned" — no provider adapter exists yet (Phase 4), so nothing
 * here pretends to be runnable. Filtering is a plain ?kind= link so
 * views are shareable and the page needs no client JavaScript.
 */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return {
    title: t("modelsTitle"),
    description: t("modelsDescription"),
    alternates: {
      languages: { en: "/en/models", "zh-CN": "/zh-CN/models" },
    },
  };
}

type KindFilter = "all" | CatalogueModel["kind"];

const filters: Array<{
  value: KindFilter;
  labelKey: "filterAll" | "filterImage" | "filterVideo";
  href: string;
}> = [
  { value: "all", labelKey: "filterAll", href: "/models" },
  { value: "image", labelKey: "filterImage", href: "/models?kind=image" },
  { value: "video", labelKey: "filterVideo", href: "/models?kind=video" },
];

function parseKind(value: string | string[] | undefined): KindFilter {
  return value === "image" || value === "video" ? value : "all";
}

function ModelCard({ model }: { model: CatalogueModel }) {
  const t = useTranslations("Models");
  const tNotes = useTranslations("ModelNotes");
  return (
    <article className="flex flex-col bg-surface p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] uppercase">
          {model.kind}
        </span>
        <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          {t("planned")}
        </span>
      </div>

      <h2 className="mt-5 text-xl font-semibold tracking-tight">
        {model.name}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">{model.provider}</p>
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted-foreground">
        {tNotes(model.slug)}
      </p>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
        <code className="font-mono text-xs text-muted-foreground">
          {model.slug}
        </code>
        <span
          aria-disabled
          title={t("openInStudioTitle")}
          className="cursor-not-allowed font-mono text-xs text-muted-foreground opacity-60"
        >
          {t("openInStudio")}
        </span>
      </div>
    </article>
  );
}

async function Catalogue({
  locale,
  searchParams,
}: {
  locale: string;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const t = await getTranslations({ locale, namespace: "Models" });
  const kind = parseKind((await searchParams).kind);
  const visible =
    kind === "all"
      ? catalogueModels
      : catalogueModels.filter((model) => model.kind === kind);

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center gap-2">
        <nav aria-label={t("filterLabel")} className="flex gap-2">
          {filters.map((filter) => {
            const count =
              filter.value === "all"
                ? catalogueModels.length
                : catalogueModels.filter(
                    (model) => model.kind === filter.value,
                  ).length;
            const active = kind === filter.value;
            return (
              <Link
                key={filter.value}
                href={filter.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-md border px-3.5 text-sm font-medium transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:bg-muted",
                )}
              >
                {t(filter.labelKey)}
                <span
                  className={cn(
                    "font-mono text-xs",
                    active
                      ? "text-primary-foreground/70"
                      : "text-muted-foreground",
                  )}
                >
                  {count}
                </span>
              </Link>
            );
          })}
        </nav>
        <span className="ml-auto font-mono text-xs text-muted-foreground">
          {t("showing", { visible: visible.length, total: catalogueModels.length })}
        </span>
      </div>

      <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((model) => (
          <ModelCard key={model.slug} model={model} />
        ))}
      </div>
    </>
  );
}

export default async function ModelsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Models" });
  const providers = new Set(catalogueModels.map((model) => model.provider));

  return (
    <section className="container-page pt-16 pb-20 sm:pt-20">
      <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
        <span className="text-accent">{t("catalogue")}</span>
        <span aria-hidden className="mx-2 text-border">
          /
        </span>
        {t("title")}
      </p>
      <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.02em] text-balance sm:text-5xl">
        {t("headline")}
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
        {t("intro", {
          count: catalogueModels.length,
          providers: providers.size,
        })}
      </p>

      <Suspense
        fallback={
          <p className="mt-10 font-mono text-xs text-muted-foreground">
            {t("loading")}
          </p>
        }
      >
        <Catalogue locale={locale} searchParams={searchParams} />
      </Suspense>

      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-8">
        <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
          {t("nextNote")}
        </p>
        <Link
          href="/#how"
          className="font-mono text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
        >
          {t("howLink")}
        </Link>
      </div>
    </section>
  );
}
