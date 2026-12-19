"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** Square mark: a box, drawn with borders instead of an icon font. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-block size-5 shrink-0 border-[1.5px] border-current",
        className,
      )}
    >
      <span className="absolute right-[3px] bottom-[3px] size-[5px] bg-accent" />
    </span>
  );
}

const localeLabels: Record<string, string> = {
  en: "EN",
  "zh-CN": "中文",
};

/** Switches locale while staying on the current page. */
function LanguageSwitcher() {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("language")} className="flex items-center gap-1">
      {routing.locales.map((option) => (
        <Link
          key={option}
          href={pathname}
          locale={option}
          aria-current={option === locale ? "true" : undefined}
          className={cn(
            "rounded px-1.5 py-1 font-mono text-xs transition-colors",
            option === locale
              ? "text-foreground underline decoration-accent underline-offset-4"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {localeLabels[option]}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader() {
  const t = useTranslations("Header");
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: t("home"), href: "/" },
    { label: t("models"), href: "/models" },
    { label: t("prompts"), href: "/prompts" },
    { label: t("pricing"), href: "/pricing" },
    { label: t("api"), href: "/api" },
    { label: t("faq"), href: "/faq" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="container-page flex h-14 items-center gap-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight"
        >
          <LogoMark />
          MUSEBOX
          <span className="font-mono text-[11px] font-normal tracking-widest text-muted-foreground">
            AI
          </span>
        </Link>

        <nav aria-label={t("primaryNav")} className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitcher />
          <a
            href="https://github.com/shibo3/musebox-ai"
            target="_blank"
            rel="noreferrer"
            className="hidden h-8 items-center rounded-md px-3 font-mono text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:inline-flex"
          >
            GitHub
          </a>
          <Link
            href="/login"
            className="hidden h-8 items-center rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:inline-flex"
          >
            {t("login")}
          </Link>
          <Link
            href="/signup"
            className="hidden h-8 items-center rounded-md bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover sm:inline-flex"
          >
            {t("signup")}
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-8 items-center justify-center rounded-md hover:bg-muted md:hidden"
          >
            <span aria-hidden className="relative block h-3 w-4">
              <span
                className={cn(
                  "absolute left-0 block h-px w-full bg-current transition-all",
                  open ? "top-1/2 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 block h-px w-full bg-current transition-all",
                  open ? "top-1/2 -rotate-45" : "bottom-0",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav aria-label={t("mobileNav")} className="border-t border-border md:hidden">
          <div className="container-page flex flex-col py-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-[15px]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://github.com/shibo3/musebox-ai"
              target="_blank"
              rel="noreferrer"
              className="py-2.5 font-mono text-sm text-muted-foreground"
            >
              GitHub
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
