import { getTranslations } from "next-intl/server";
import { Generator } from "@/components/generator";
import { catalogueModels } from "@/data/models";
import { Link } from "@/i18n/navigation";

export async function StudioPageView({
  kind,
}: {
  kind: "image" | "video";
}) {
  const t = await getTranslations("Pages");
  const notes = await getTranslations("ModelNotes");
  const models = catalogueModels.filter((m) => m.kind === kind);
  const isImage = kind === "image";

  return (
    <>
      <section className="container-page pt-12 pb-6 sm:pt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {isImage ? t("imagePageHeadline") : t("videoPageHeadline")}
          </h1>
          <Link
            href={isImage ? "/video" : "/image"}
            className="text-sm font-medium underline decoration-accent underline-offset-4"
          >
            {isImage ? t("switchToVideo") : t("switchToImage")}
          </Link>
        </div>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          {isImage ? t("imagePageSub") : t("videoPageSub")}
        </p>
      </section>

      <section className="container-page">
        <Generator directions={[]} initialKind={kind} />
      </section>

      <section className="container-page py-16">
        <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
          {t("supportedModels")}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          {isImage ? t("availableImageModels") : t("availableVideoModels")}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {models.map((m) => (
            <article
              key={m.slug}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold tracking-tight">{m.name}</h3>
                <span className="shrink-0 rounded border border-border px-1.5 py-0.5 font-mono text-[11px]">
                  {m.credits} {t("credits")}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {m.provider} · {notes(m.slug)}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
