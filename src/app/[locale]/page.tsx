import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { catalogueModels } from "@/data/models";
import { Link } from "@/i18n/navigation";

/**
 * Homepage, Phase 1.
 *
 * Layout follows the catalogue-first pattern of fal.ai / Replicate:
 * a plain statement, the product surface itself, then the model index
 * as a table of facts. Copy stays concrete; anything not built yet is
 * labelled as such instead of dressed up as live.
 */

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
      <span className="text-accent">{index}</span>
      <span aria-hidden className="mx-2 text-border">
        /
      </span>
      {children}
    </p>
  );
}

/** Static preview of the studio surface (Phase 2 builds the real one). */
function StudioPreview() {
  const t = useTranslations("Home");
  return (
    <div
      id="studio"
      className="overflow-hidden rounded-xl border border-border bg-surface text-left shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_40px_-24px_rgba(0,0,0,0.25)]"
    >
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
          Studio
        </span>
        <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px]">
          flux-1-pro
        </span>
        <span className="ml-auto font-mono text-[11px] text-muted-foreground">
          {t("studioPreview")}
        </span>
      </div>

      <div className="grid md:grid-cols-[1fr_220px]">
        <div className="p-4 sm:p-5">
          <label
            htmlFor="studio-prompt"
            className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase"
          >
            {t("promptLabel")}
          </label>
          <textarea
            id="studio-prompt"
            rows={3}
            disabled
            defaultValue={t("promptExample")}
            className="mt-2 w-full resize-none rounded-lg border border-border bg-background px-3.5 py-3 text-[15px] leading-relaxed disabled:opacity-100"
          />

          <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-border bg-border">
            {[
              [t("aspect"), "4 : 3"],
              [t("outputs"), "4"],
              [t("format"), "PNG"],
            ].map(([label, value]) => (
              <div key={label} className="bg-surface px-3.5 py-3">
                <p className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                  {label}
                </p>
                <p className="mt-1 font-mono text-sm">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span
              aria-disabled
              className="inline-flex h-10 cursor-not-allowed items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground opacity-60"
            >
              {t("generate")}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {t("generationNote")}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px border-t border-border bg-border md:border-t-0 md:border-l">
          {["01", "02", "03", "04"].map((n) => (
            <div
              key={n}
              className="relative flex aspect-[4/3] items-end bg-muted p-2.5 md:aspect-auto"
            >
              <span className="font-mono text-[11px] text-muted-foreground">
                out_{n}.png
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Home" });
  const tNotes = await getTranslations({ locale, namespace: "ModelNotes" });
  const steps = [
    { title: t("step1Title"), body: t("step1Body") },
    { title: t("step2Title"), body: t("step2Body") },
    { title: t("step3Title"), body: t("step3Body") },
  ];
  return (
    <>
      {/* Hero */}
      <section className="container-page pt-16 pb-14 sm:pt-24 sm:pb-20">
        <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
          {t("eyebrow")}
        </p>
        <h1 className="mt-5 max-w-3xl text-[42px] leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-6xl">
          {t("headlineLine1")}
          <br />
          {t("headlineLine2")}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
          {t("intro")}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/models"
            className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            {t("browseCatalogue")}
          </Link>
          <a
            href="https://github.com/shibo3/musebox-ai"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center rounded-md border border-border px-5 text-[15px] font-medium transition-colors hover:bg-muted"
          >
            {t("followBuild")}
          </a>
          <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {t("inDevelopment")}
          </span>
        </div>

        <div className="mt-14">
          <StudioPreview />
        </div>
      </section>

      {/* Model index */}
      <section id="models" className="border-t border-border">
        <div className="container-page py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionLabel index="01">{t("modelIndex")}</SectionLabel>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                {t("firstCatalogue")}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t("catalogueNote")}
            </p>
          </div>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-y border-border">
                  {[t("tableModel"), t("tableProvider"), t("tableType"), t("tableNotes"), t("tableStatus")].map(
                    (heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="py-3 pr-6 font-mono text-[11px] font-normal tracking-widest text-muted-foreground uppercase last:pr-0"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {catalogueModels.map((model) => (
                  <tr
                    key={model.slug}
                    className="border-b border-border transition-colors hover:bg-muted/60"
                  >
                    <td className="py-4 pr-6">
                      <span className="font-medium">{model.name}</span>
                      <span className="ml-3 hidden font-mono text-xs text-muted-foreground lg:inline">
                        {model.slug}
                      </span>
                    </td>
                    <td className="py-4 pr-6 text-muted-foreground">
                      {model.provider}
                    </td>
                    <td className="py-4 pr-6">
                      <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] uppercase">
                        {model.kind}
                      </span>
                    </td>
                    <td className="py-4 pr-6 text-muted-foreground">
                      {tNotes(model.slug)}
                    </td>
                    <td className="py-4">
                      <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                        <span
                          aria-hidden
                          className="size-1.5 rounded-full bg-accent"
                        />
                        {t("planned")}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t border-border">
        <div className="container-page py-16 sm:py-20">
          <SectionLabel index="02">{t("howItWorks")}</SectionLabel>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-balance">
            {t("howHeadline")}
          </h2>

          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
            {steps.map((step, i) => (
              <article key={step.title} className="bg-surface p-6 sm:p-8">
                <p className="font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-8">
            <p className="text-[15px]">
              {t("builtInOpen")}
            </p>
            <a
              href="https://github.com/shibo3/musebox-ai"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
            >
              github.com/shibo3/musebox-ai
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
