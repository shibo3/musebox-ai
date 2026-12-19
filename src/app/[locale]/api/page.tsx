import { getTranslations, setRequestLocale } from "next-intl/server";

const example = `curl https://api.musebox.ai/v1/generations \\
  -H "Authorization: Bearer $MUSEBOX_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "flux-1-pro",
    "prompt": "A ceramic teapot on a linen cloth, window light",
    "aspect_ratio": "4:3",
    "resolution": "2K"
  }'`;

export default async function ApiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Pages");

  return (
    <section className="container-page py-12 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {t("apiHeadline")}
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
        {t("apiIntro")}
      </p>
      <pre className="mt-8 max-w-3xl overflow-x-auto rounded-xl border border-border bg-surface p-5 font-mono text-[13px] leading-relaxed">
        {example}
      </pre>
    </section>
  );
}
