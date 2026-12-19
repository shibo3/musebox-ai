import { useTranslations } from "next-intl";
import { LogoMark } from "@/components/site-header";
import { Link } from "@/i18n/navigation";

export function SiteFooter() {
  const t = useTranslations("Footer");

  const columns: Array<{
    heading: string;
    links: Array<{ label: string; href: string; external?: boolean }>;
  }> = [
    {
      heading: t("product"),
      links: [
        { label: t("image"), href: "/studio" },
        { label: t("video"), href: "/studio" },
        { label: t("gallery"), href: "/prompts" },
        { label: t("pricing"), href: "/pricing" },
        { label: t("apiDocs"), href: "/api" },
        { label: t("faq"), href: "/faq" },
      ],
    },
    {
      heading: t("catalogue"),
      links: [
        { label: t("models"), href: "/models" },
        { label: t("imageModels"), href: "/models?kind=image" },
        { label: t("videoModels"), href: "/models?kind=video" },
      ],
    },
    {
      heading: t("legal"),
      links: [
        { label: t("terms"), href: "/terms" },
        { label: t("privacy"), href: "/privacy" },
      ],
    },
    {
      heading: t("project"),
      links: [
        {
          label: "GitHub",
          href: "https://github.com/shibo3/musebox-ai",
          external: true,
        },
        {
          label: t("roadmap"),
          href: "https://github.com/shibo3/musebox-ai/blob/main/docs/TASKS.md",
          external: true,
        },
      ],
    },
  ];

  return (
    <footer className="border-t border-border">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <p className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight">
            <LogoMark />
            MUSEBOX
            <span className="font-mono text-[11px] font-normal tracking-widest text-muted-foreground">
              AI
            </span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {t("tagline")}
          </p>
          <p className="mt-4 flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {t("status")}
          </p>
        </div>

        {columns.map((column) => (
          <nav key={column.heading} aria-label={column.heading}>
            <h2 className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
              {column.heading}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-wrap items-center gap-x-6 gap-y-2 py-5 font-mono text-xs text-muted-foreground">
          <span>© 2026 MUSEBOX AI</span>
          <span>{t("rights")}</span>
          <span className="ml-auto">EN / 中文</span>
        </div>
      </div>
    </footer>
  );
}
