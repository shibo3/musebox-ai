import Link from "next/link";
import { LogoMark } from "@/components/site-header";

const columns: Array<{
  heading: string;
  links: Array<{ label: string; href: string; external?: boolean }>;
}> = [
  {
    heading: "Product",
    links: [
      { label: "Models", href: "/models" },
      { label: "Studio", href: "/#studio" },
      { label: "How it works", href: "/#how" },
    ],
  },
  {
    heading: "Catalogue",
    links: [
      { label: "Image models", href: "/models?kind=image" },
      { label: "Video models", href: "/models?kind=video" },
    ],
  },
  {
    heading: "Project",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/shibo3/musebox-ai",
        external: true,
      },
      {
        label: "Roadmap",
        href: "https://github.com/shibo3/musebox-ai/blob/main/docs/TASKS.md",
        external: true,
      },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <p className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight">
            <LogoMark />
            MUSEBOX
            <span className="font-mono text-[11px] font-normal tracking-widest text-muted-foreground">
              AI
            </span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Image and video models from different providers, in one
            workspace with one balance. Built in the open.
          </p>
          <p className="mt-4 flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            In development — nothing is live yet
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
          <span>Model names belong to their providers.</span>
          <span className="ml-auto">EN / 中文 — i18n in progress</span>
        </div>
      </div>
    </footer>
  );
}
