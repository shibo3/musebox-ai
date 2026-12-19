import { getTranslations, setRequestLocale } from "next-intl/server";
import { cn } from "@/lib/utils";

const packs = [
  { key: "packStarter", price: "$5", credits: 250, popular: false },
  { key: "packCreator", price: "$15", credits: 900, popular: true },
  { key: "packStudio", price: "$40", credits: 2800, popular: false },
] as const;

export default async function PricingPage({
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
        {t("pricingHeadline")}
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
        {t("pricingIntro")}
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {packs.map((pack) => (
          <div
            key={pack.key}
            className={cn(
              "rounded-2xl border bg-surface p-6",
              pack.popular ? "border-foreground" : "border-border",
            )}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-medium">{t(pack.key)}</h2>
              {pack.popular && (
                <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] tracking-widest uppercase">
                  {t("mostPopular")}
                </span>
              )}
            </div>
            <p className="mt-4 text-4xl font-semibold tracking-tight">
              {pack.price}
            </p>
            <p className="mt-1 font-mono text-sm text-muted-foreground">
              {pack.credits.toLocaleString()} {t("credits")}
            </p>
            <ul className="mt-5 space-y-1.5 text-sm text-muted-foreground">
              <li>
                ≈ {pack.credits} {t("perImage")} (1K)
              </li>
              <li>
                ≈ {Math.floor(pack.credits / 10)} {t("perVideo")} (720p)
              </li>
            </ul>
            <button
              type="button"
              disabled
              className="mt-6 h-10 w-full cursor-not-allowed rounded-md bg-primary text-sm font-medium text-primary-foreground opacity-50"
            >
              {t("notYet")}
            </button>
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted-foreground">{t("pricingNote")}</p>
    </section>
  );
}
