import { Button } from "@/components/ui/button";

/**
 * Placeholder until the real homepage step in docs/TASKS.md.
 * It exists to exercise the design tokens and layout shell end to end.
 */
export default function Home() {
  return (
    <section className="container-page flex flex-1 flex-col items-center justify-center gap-6 py-24 text-center">
      <p className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
        Coming soon
      </p>
      <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Every AI image &amp; video model,{" "}
        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          one box
        </span>
        .
      </h1>
      <p className="max-w-xl text-lg text-pretty text-muted-foreground">
        MUSEBOX AI is being built in the open. The design system is in place;
        navigation, the homepage, and the model catalogue come next.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button size="lg" disabled>
          Start creating
        </Button>
        <Button size="lg" variant="outline" disabled>
          Browse models
        </Button>
      </div>
    </section>
  );
}
