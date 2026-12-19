import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Pages");
  const faq = await getTranslations("Faq");
  const items = [1, 2, 3, 4, 5, 6] as const;

  return (
    <section className="container-page py-12 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {t("faqHeadline")}
      </h1>
      <div className="mt-10 max-w-3xl divide-y divide-border border-y border-border">
        {items.map((n) => (
          <details key={n} className="group py-5">
            <summary className="cursor-pointer list-none font-medium">
              {faq(`q${n}`)}
            </summary>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              {faq(`a${n}`)}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
