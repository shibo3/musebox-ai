"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { catalogueModels } from "@/data/models";
import { cn } from "@/lib/utils";

const imageModels = catalogueModels.filter((m) => m.kind === "image");
const aspects = ["1:1", "4:3", "3:4", "16:9", "9:16"] as const;
type Aspect = (typeof aspects)[number];

const aspectClass: Record<Aspect, string> = {
  "1:1": "aspect-square",
  "4:3": "aspect-[4/3]",
  "3:4": "aspect-[3/4]",
  "16:9": "aspect-video",
  "9:16": "aspect-[9/16]",
};

interface MockOutput {
  id: number;
  model: string;
  prompt: string;
  aspect: Aspect;
  seed: number;
  /** Deterministic grey value so each tile reads as a distinct frame. */
  tone: number;
}

function toneFor(seed: number, index: number): number {
  return 18 + ((seed * 31 + index * 47) % 55);
}

export function StudioClient() {
  const t = useTranslations("Studio");
  const [model, setModel] = useState(imageModels[0].slug);
  const [prompt, setPrompt] = useState("");
  const [aspect, setAspect] = useState<Aspect>("4:3");
  const [count, setCount] = useState(4);
  const [seedInput, setSeedInput] = useState("");
  const [generating, setGenerating] = useState(false);
  const [outputs, setOutputs] = useState<MockOutput[]>([]);
  const [history, setHistory] = useState<MockOutput[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function generate() {
    if (generating || prompt.trim() === "") return;
    setGenerating(true);
    const seed =
      seedInput.trim() === ""
        ? Math.floor(Math.random() * 1_000_000)
        : Number(seedInput) || 0;
    const batch: MockOutput[] = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i,
      model,
      prompt: prompt.trim(),
      aspect,
      seed: seed + i,
      tone: toneFor(seed, i),
    }));
    // Simulated latency only; Phase 4 swaps this for a provider call.
    timer.current = setTimeout(() => {
      setOutputs(batch);
      setHistory((prev) => [...batch, ...prev].slice(0, 12));
      setGenerating(false);
    }, 1400);
  }

  const labelClass =
    "font-mono text-[11px] tracking-widest text-muted-foreground uppercase";

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      {/* Controls */}
      <div className="h-fit rounded-xl border border-border bg-surface p-5">
        <label htmlFor="studio-model" className={labelClass}>
          {t("model")}
        </label>
        <select
          id="studio-model"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="mt-2 h-10 w-full rounded-md border border-border bg-background px-3 text-sm"
        >
          {imageModels.map((m) => (
            <option key={m.slug} value={m.slug}>
              {m.name} · {m.provider} ({t("planned")})
            </option>
          ))}
        </select>

        <label htmlFor="studio-prompt" className={cn(labelClass, "mt-6 block")}>
          {t("prompt")}
        </label>
        <textarea
          id="studio-prompt"
          rows={5}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={t("promptPlaceholder")}
          className="mt-2 w-full resize-none rounded-lg border border-border bg-background px-3.5 py-3 text-[15px] leading-relaxed"
        />

        <p className={cn(labelClass, "mt-6")}>{t("aspect")}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {aspects.map((a) => (
            <button
              key={a}
              type="button"
              aria-pressed={aspect === a}
              onClick={() => setAspect(a)}
              className={cn(
                "h-8 rounded-md border px-3 font-mono text-xs transition-colors",
                aspect === a
                  ? "border-foreground bg-foreground text-background"
                  : "border-border hover:bg-muted",
              )}
            >
              {a}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div>
            <p className={labelClass}>{t("outputs")}</p>
            <div className="mt-2 flex gap-1.5">
              {[1, 2, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={count === n}
                  onClick={() => setCount(n)}
                  className={cn(
                    "h-8 flex-1 rounded-md border font-mono text-xs transition-colors",
                    count === n
                      ? "border-foreground bg-foreground text-background"
                      : "border-border hover:bg-muted",
                  )}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="studio-seed" className={labelClass}>
              {t("seed")}
            </label>
            <input
              id="studio-seed"
              inputMode="numeric"
              value={seedInput}
              onChange={(e) => setSeedInput(e.target.value)}
              placeholder={t("seedRandom")}
              className="mt-2 h-8 w-full rounded-md border border-border bg-background px-3 font-mono text-xs"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={generate}
          disabled={generating || prompt.trim() === ""}
          className="mt-7 h-11 w-full rounded-md bg-primary text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {generating ? t("generating") : t("generate")}
        </button>
      </div>

      {/* Results */}
      <div>
        {outputs.length === 0 ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center rounded-xl border border-dashed border-border px-6 text-center">
            <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
              {t("mockBadge")}
            </p>
            <p className="mt-3 text-lg font-medium">{t("emptyTitle")}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t("emptyBody")}
            </p>
          </div>
        ) : (
          <div
            className={cn(
              "grid gap-4",
              outputs.length === 1 ? "grid-cols-1" : "grid-cols-2",
            )}
          >
            {outputs.map((out, i) => (
              <figure
                key={out.id}
                className="overflow-hidden rounded-xl border border-border bg-surface"
              >
                <div
                  className={cn("relative w-full", aspectClass[out.aspect])}
                  style={{
                    backgroundColor: `hsl(40 6% ${out.tone}%)`,
                  }}
                >
                  <span className="absolute top-2.5 left-2.5 rounded border border-white/40 px-1.5 py-0.5 font-mono text-[10px] tracking-widest text-white/90 uppercase">
                    {t("mockBadge")}
                  </span>
                  <span className="absolute right-2.5 bottom-2.5 font-mono text-[11px] text-white/80">
                    out_{String(i + 1).padStart(2, "0")}.png
                  </span>
                </div>
                <figcaption className="space-y-1 px-3.5 py-3">
                  <p className="truncate text-sm">{out.prompt}</p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {out.model} · {out.aspect} · seed {out.seed}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <h2 className={cn(labelClass, "mt-10")}>{t("history")}</h2>
        {history.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            {t("historyEmpty")}
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-border border-y border-border">
            {history.map((out) => (
              <li
                key={out.id}
                className="flex items-baseline gap-4 py-2.5 text-sm"
              >
                <span
                  aria-hidden
                  className="size-2.5 shrink-0 translate-y-px rounded-[2px]"
                  style={{ backgroundColor: `hsl(40 6% ${out.tone}%)` }}
                />
                <span className="min-w-0 flex-1 truncate">{out.prompt}</span>
                <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                  {out.model} · {out.aspect} · {out.seed}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
