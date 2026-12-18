"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Models", href: "/models" },
  { label: "Image", href: "/models?kind=image" },
  { label: "Video", href: "/models?kind=video" },
  { label: "How it works", href: "/#how" },
];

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

export function SiteHeader() {
  const [open, setOpen] = useState(false);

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

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href="https://github.com/shibo3/musebox-ai"
            target="_blank"
            rel="noreferrer"
            className="hidden h-8 items-center rounded-md px-3 font-mono text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:inline-flex"
          >
            GitHub
          </a>
          <span
            aria-disabled
            title="Accounts open in a later phase"
            className="inline-flex h-8 cursor-not-allowed items-center rounded-md bg-primary px-3.5 text-sm font-medium text-primary-foreground opacity-60"
          >
            Start creating
          </span>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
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
        <nav
          aria-label="Mobile"
          className="border-t border-border md:hidden"
        >
          <div className="container-page flex flex-col py-2">
            {navItems.map((item) => (
              <Link
                key={item.label}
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
