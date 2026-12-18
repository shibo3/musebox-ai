import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { catalogueModels, type CatalogueModel } from "@/data/models";
import { cn } from "@/lib/utils";

/**
 * Models page, Phase 1: the full static catalogue.
 *
 * Data comes from src/data/models.ts and every entry is honestly
 * "planned" — no provider adapter exists yet (Phase 4), so nothing
 * here pretends to be runnable. Filtering is a plain ?kind= link so
 * views are shareable and the page needs no client JavaScript.
 */

export const metadata: Metadata = {
  title: "Models",
  description:
    "The image and video models MUSEBOX AI plans to aggregate first, with provider and status shown as-is.",
};

type KindFilter = "all" | CatalogueModel["kind"];

const filters: Array<{ value: KindFilter; label: string; href: string }> = [
  { value: "all", label: "All", href: "/models" },
  { value: "image", label: "Image", href: "/models?kind=image" },
  { value: "video", label: "Video", href: "/models?kind=video" },
];

function parseKind(value: string | string[] | undefined): KindFilter {
  return value === "image" || value === "video" ? value : "all";
}

function ModelCard({ model }: { model: CatalogueModel }) {
  return (
    <article className="flex flex-col bg-surface p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] uppercase">
          {model.kind}
        </span>
        <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          {model.status}
        </span>
      </div>

      <h2 className="mt-5 text-xl font-semibold tracking-tight">
        {model.name}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">{model.provider}</p>
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted-foreground">
        {model.note}
      </p>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
        <code className="font-mono text-xs text-muted-foreground">
          {model.slug}
        </code>
        <span
          aria-disabled
          title="The studio opens in Phase 2; provider adapters land in Phase 4"
          className="cursor-not-allowed font-mono text-xs text-muted-foreground opacity-60"
        >
          Open in studio →
        </span>
      </div>
    </article>
  );
}

async function Catalogue({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const kind = parseKind((await searchParams).kind);
  const visible =
    kind === "all"
      ? catalogueModels
      : catalogueModels.filter((model) => model.kind === kind);

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center gap-2">
        <nav aria-label="Filter models by type" className="flex gap-2">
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
                {filter.label}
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
          showing {visible.length} of {catalogueModels.length}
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

export default function ModelsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const providers = new Set(catalogueModels.map((model) => model.provider));

  return (
    <section className="container-page pt-16 pb-20 sm:pt-20">
      <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
        <span className="text-accent">Catalogue</span>
        <span aria-hidden className="mx-2 text-border">
          /
        </span>
        Models
      </p>
      <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.02em] text-balance sm:text-5xl">
        The first catalogue
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
        {catalogueModels.length} image and video models from{" "}
        {providers.size} providers, planned for the first release. None
        are wired up yet — status is shown as-is, and each model goes
        live only when its provider adapter ships.
      </p>

      <Suspense
        fallback={
          <p className="mt-10 font-mono text-xs text-muted-foreground">
            loading catalogue…
          </p>
        }
      >
        <Catalogue searchParams={searchParams} />
      </Suspense>

      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-8">
        <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
          The studio interface comes next (Phase 2, mock generation);
          real provider adapters follow in Phase 4.
        </p>
        <Link
          href="/#how"
          className="font-mono text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
        >
          How MUSEBOX works →
        </Link>
      </div>
    </section>
  );
}
