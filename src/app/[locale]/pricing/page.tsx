import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const packs = [
  { price: 10, credits: 500, best: false },
  { price: 30, credits: 1600, best: false },
  { price: 50, credits: 3000, best: true },
  { price: 100, credits: 6000, best: false },
] as const;

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Pages");
  const trust = [t("trust1"), t("trust2"), t("trust3"), t("trust4")];

  return (
    <section className="container-page py-12 sm:py-16">
      <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
        {t("pricingHeadline")}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        {t("pricingSub")}
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
        {t("pricingIntro")}
      </p>

      <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
        {trust.map((item) => (
          <li key={item} className="flex items-center gap-2 text-sm">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {packs.map((pack) => (
          <div
            key={pack.price}
            className={cn(
              "relative rounded-2xl border bg-surface p-6",
              pack.best ? "border-foreground" : "border-border",
            )}
          >
            {pack.best && (
              <span className="absolute -top-2.5 right-4 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] tracking-widest uppercase">
                {t("bestValue")}
              </span>
            )}
            <p className="text-4xl font-semibold tracking-tight">
              ${pack.price}
            </p>
            <p className="mt-1 font-mono text-sm">
              {pack.credits.toLocaleString()} {t("credits")}
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              ${(pack.price / pack.credits).toFixed(3)} {t("perCredit")}
            </p>
            <ul className="mt-5 space-y-1.5 text-sm text-muted-foreground">
              <li>{t("upToImages", { n: Math.floor(pack.credits / 2) })}</li>
              <li>{t("upToVideos", { n: Math.floor(pack.credits / 15) })}</li>
              <li>{t("noSubscription")}</li>
              <li>{t("neverExpire")}</li>
            </ul>
            <Link
              href="/login"
              className="mt-6 flex h-10 items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              {t("loginToBuy")}
            </Link>
            <p className="mt-3 text-center font-mono text-[11px] text-muted-foreground">
              {t("notYet")}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted-foreground">{t("pricingNote")}</p>
    </section>
  );
}
