import { getTranslations, setRequestLocale } from "next-intl/server";
import { catalogueModels, type CatalogueModel } from "@/data/models";
import { Link } from "@/i18n/navigation";

function ModelCard({
  model,
  note,
  planned,
  creditsLabel,
}: {
  model: CatalogueModel;
  note: string;
  planned: string;
  creditsLabel: string;
}) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-tight">{model.name}</h3>
        <span className="shrink-0 rounded border border-border px-1.5 py-0.5 font-mono text-[11px]">
          {model.credits} {creditsLabel}
        </span>
      </div>
      <p className="mt-1 font-mono text-xs text-muted-foreground">
        {model.provider} · {note}
      </p>
      <p className="mt-3 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
        <span aria-hidden className="size-1.5 rounded-full bg-accent" />
        {planned}
      </p>
    </article>
  );
}

export default async function ModelsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Pages");
  const notes = await getTranslations("ModelNotes");
  const gen = await getTranslations("Generator");
  const images = catalogueModels.filter((m) => m.kind === "image");
  const videos = catalogueModels.filter((m) => m.kind === "video");

  const section = (
    title: string,
    studioHref: string,
    studioLabel: string,
    models: CatalogueModel[],
  ) => (
    <div className="mt-14">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <Link
          href={studioHref}
          className="shrink-0 text-sm font-medium underline decoration-accent underline-offset-4"
        >
          {studioLabel}
        </Link>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {models.map((m) => (
          <ModelCard
            key={m.slug}
            model={m}
            note={notes(m.slug)}
            planned={gen("planned")}
            creditsLabel={t("credits")}
          />
        ))}
      </div>
    </div>
  );

  return (
    <section className="container-page py-12 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {t("modelsHeadline")}
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
        {t("modelsIntro")}
      </p>

      {section(
        t("imageModelsCount", { n: images.length }),
        "/image",
        t("openImageStudio"),
        images,
      )}
      {section(
        t("videoModelsCount", { n: videos.length }),
        "/video",
        t("openVideoStudio"),
        videos,
      )}

      <div className="mt-16">
        <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
          {t("comparison")}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          {t("comparisonSub")}
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted font-mono text-[11px] tracking-widest uppercase">
                <th className="px-4 py-3 font-normal">{t("colModel")}</th>
                <th className="px-4 py-3 font-normal">{t("colProvider")}</th>
                <th className="px-4 py-3 font-normal">{t("colType")}</th>
                <th className="px-4 py-3 font-normal">{t("colCredits")}</th>
                <th className="px-4 py-3 font-normal">{t("colStatus")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {catalogueModels.map((m) => (
                <tr key={m.slug}>
                  <td className="px-4 py-3 font-medium">{m.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {m.provider}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs uppercase">
                    {m.kind}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{m.credits}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    {gen("planned")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
