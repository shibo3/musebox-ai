import Link from "next/link";
import { catalogueModels } from "@/data/models";

/**
 * Homepage, Phase 1.
 *
 * Layout follows the catalogue-first pattern of fal.ai / Replicate:
 * a plain statement, the product surface itself, then the model index
 * as a table of facts. Copy stays concrete; anything not built yet is
 * labelled as such instead of dressed up as live.
 */

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
      <span className="text-accent">{index}</span>
      <span aria-hidden className="mx-2 text-border">
        /
      </span>
      {children}
    </p>
  );
}

/** Static preview of the studio surface (Phase 2 builds the real one). */
function StudioPreview() {
  return (
    <div
      id="studio"
      className="overflow-hidden rounded-xl border border-border bg-surface text-left shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_40px_-24px_rgba(0,0,0,0.25)]"
    >
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
          Studio
        </span>
        <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px]">
          flux-1-pro
        </span>
        <span className="ml-auto font-mono text-[11px] text-muted-foreground">
          preview
        </span>
      </div>

      <div className="grid md:grid-cols-[1fr_220px]">
        <div className="p-4 sm:p-5">
          <label
            htmlFor="studio-prompt"
            className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase"
          >
            Prompt
          </label>
          <textarea
            id="studio-prompt"
            rows={3}
            disabled
            defaultValue="A ceramic teapot on a linen cloth, window light from the left, shot on medium format film"
            className="mt-2 w-full resize-none rounded-lg border border-border bg-background px-3.5 py-3 text-[15px] leading-relaxed disabled:opacity-100"
          />

          <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-border bg-border">
            {[
              ["Aspect", "4 : 3"],
              ["Outputs", "4"],
              ["Format", "PNG"],
            ].map(([label, value]) => (
              <div key={label} className="bg-surface px-3.5 py-3">
                <p className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                  {label}
                </p>
                <p className="mt-1 font-mono text-sm">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span
              aria-disabled
              className="inline-flex h-10 cursor-not-allowed items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground opacity-60"
            >
              Generate
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              generation opens in Phase 2
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px border-t border-border bg-border md:border-t-0 md:border-l">
          {["01", "02", "03", "04"].map((n) => (
            <div
              key={n}
              className="relative flex aspect-[4/3] items-end bg-muted p-2.5 md:aspect-auto"
            >
              <span className="font-mono text-[11px] text-muted-foreground">
                out_{n}.png
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const steps = [
  {
    title: "Pick a model",
    body: "Image and video models from different providers sit in one catalogue. Compare them by what they actually do, not by landing-page claims.",
  },
  {
    title: "Generate in one studio",
    body: "One prompt box, one set of parameters, one history. Switch models without re-learning a new interface or opening another account.",
  },
  {
    title: "Pay per output",
    body: "A single credit balance across every model. No subscription per provider, no unused seats, no surprise renewals.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="container-page pt-16 pb-14 sm:pt-24 sm:pb-20">
        <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
          AI image &amp; video — model aggregator
        </p>
        <h1 className="mt-5 max-w-3xl text-[42px] leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-6xl">
          Every model.
          <br />
          One workspace.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
          MUSEBOX puts image and video models from different providers
          behind one account and one balance, so you can use the right
          model for each job instead of the one you already paid for.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="#models"
            className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Browse the catalogue
          </Link>
          <a
            href="https://github.com/shibo3/musebox-ai"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center rounded-md border border-border px-5 text-[15px] font-medium transition-colors hover:bg-muted"
          >
            Follow the build
          </a>
          <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            In development
          </span>
        </div>

        <div className="mt-14">
          <StudioPreview />
        </div>
      </section>

      {/* Model index */}
      <section id="models" className="border-t border-border">
        <div className="container-page py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionLabel index="01">Model index</SectionLabel>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                The first catalogue
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Eight models planned for the first release. Status is shown
              as-is: none of these are wired up yet.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-y border-border">
                  {["Model", "Provider", "Type", "Notes", "Status"].map(
                    (heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="py-3 pr-6 font-mono text-[11px] font-normal tracking-widest text-muted-foreground uppercase last:pr-0"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {catalogueModels.map((model) => (
                  <tr
                    key={model.slug}
                    className="border-b border-border transition-colors hover:bg-muted/60"
                  >
                    <td className="py-4 pr-6">
                      <span className="font-medium">{model.name}</span>
                      <span className="ml-3 hidden font-mono text-xs text-muted-foreground lg:inline">
                        {model.slug}
                      </span>
                    </td>
                    <td className="py-4 pr-6 text-muted-foreground">
                      {model.provider}
                    </td>
                    <td className="py-4 pr-6">
                      <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] uppercase">
                        {model.kind}
                      </span>
                    </td>
                    <td className="py-4 pr-6 text-muted-foreground">
                      {model.note}
                    </td>
                    <td className="py-4">
                      <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                        <span
                          aria-hidden
                          className="size-1.5 rounded-full bg-accent"
                        />
                        planned
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t border-border">
        <div className="container-page py-16 sm:py-20">
          <SectionLabel index="02">How it works</SectionLabel>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-balance">
            One account instead of eight
          </h2>

          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
            {steps.map((step, i) => (
              <article key={step.title} className="bg-surface p-6 sm:p-8">
                <p className="font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-8">
            <p className="text-[15px]">
              Built in the open, one step a day.
            </p>
            <a
              href="https://github.com/shibo3/musebox-ai"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
            >
              github.com/shibo3/musebox-ai
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
