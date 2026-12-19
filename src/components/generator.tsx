"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { catalogueModels } from "@/data/models";
import { cn } from "@/lib/utils";

type Kind = "image" | "video";

const aspects = ["auto", "1:1", "4:3", "3:4", "16:9", "9:16"] as const;
const imageResolutions = ["1K", "2K", "4MP"] as const;
const videoResolutions = ["720p", "1080p"] as const;
const durations = [5, 10, 15, 30] as const;

const creditCost: Record<string, number> = {
  "1K": 1,
  "2K": 2,
  "4MP": 4,
  "720p": 10,
  "1080p": 20,
};

interface Task {
  id: number;
  kind: Kind;
  model: string;
  prompt: string;
  aspect: string;
  detail: string;
  tone: number;
}

export interface Direction {
  title: string;
  kind: Kind;
  prompt: string;
  tone: number;
}

export function Generator({
  directions,
  initialKind = "image",
}: {
  directions: Direction[];
  initialKind?: Kind;
}) {
  const t = useTranslations("Generator");
  const [kind, setKind] = useState<Kind>(initialKind);
  const models = catalogueModels.filter((m) => m.kind === kind);
  const [model, setModel] = useState(models[0].slug);
  const [prompt, setPrompt] = useState("");
  const [aspect, setAspect] = useState<string>("auto");
  const [resolution, setResolution] = useState<string>(
    initialKind === "image" ? "1K" : "720p",
  );
  const [duration, setDuration] = useState<number>(10);
  const [refs, setRefs] = useState<string[]>([]);
  const [generating, setGenerating] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      refs.forEach((url) => URL.revokeObjectURL(url));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  function switchKind(next: Kind) {
    setKind(next);
    setModel(catalogueModels.find((m) => m.kind === next)!.slug);
    setResolution(next === "image" ? "1K" : "720p");
  }

  function addRefs(files: FileList | null) {
    if (!files) return;
    const urls = Array.from(files)
      .slice(0, 10 - refs.length)
      .map((f) => URL.createObjectURL(f));
    setRefs((prev) => [...prev, ...urls].slice(0, 10));
  }

  const credits =
    kind === "image"
      ? creditCost[resolution]
      : creditCost[resolution] * (duration / 5);

  function generate() {
    if (generating || prompt.trim() === "") return;
    setGenerating(true);
    const task: Task = {
      id: Date.now(),
      kind,
      model,
      prompt: prompt.trim(),
      aspect,
      detail:
        kind === "image" ? resolution : `${resolution} · ${duration}s`,
      tone: 18 + ((Date.now() / 1000) % 55),
    };
    timer.current = setTimeout(() => {
      setTasks((prev) => [task, ...prev]);
      setGenerating(false);
    }, 1400);
  }

  const labelClass =
    "font-mono text-[11px] tracking-widest text-muted-foreground uppercase";
  const chip = (active: boolean) =>
    cn(
      "h-8 rounded-md border px-3 font-mono text-xs transition-colors",
      active
        ? "border-foreground bg-foreground text-background"
        : "border-border hover:bg-muted",
    );

  return (
    <div>
      {/* Generator panel */}
      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex rounded-lg border border-border p-1">
            {(["image", "video"] as Kind[]).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={kind === k}
                onClick={() => switchKind(k)}
                className={cn(
                  "h-9 rounded-md px-5 text-sm font-medium transition-colors",
                  kind === k
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t(k)}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2">
            <span className={labelClass}>{t("model")}</span>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="h-10 rounded-md border border-border bg-background px-3 text-sm"
            >
              {models.map((m) => (
                <option key={m.slug} value={m.slug}>
                  {m.name} · {m.provider} ({t("planned")})
                </option>
              ))}
            </select>
          </label>
          <span className="ml-auto font-mono text-xs text-muted-foreground">
            {t("fromCredits", { credits: kind === "image" ? 1 : 10 })}
          </span>
        </div>

        <label className={cn(labelClass, "mt-6 block")} htmlFor="gen-prompt">
          {t("prompt")}
        </label>
        <div className="relative mt-2">
          <textarea
            id="gen-prompt"
            rows={4}
            maxLength={10000}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={t("promptPlaceholder")}
            className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3.5 text-[15px] leading-relaxed"
          />
          <span className="absolute right-3 bottom-3 font-mono text-[11px] text-muted-foreground">
            {prompt.length} / 10000
          </span>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-[1fr_auto]">
          <div>
            <p className={labelClass}>
              {t("referenceImages")}{" "}
              <span className="normal-case">
                ({t("referenceHint")}) {refs.length} / 10
              </span>
            </p>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                addRefs(e.dataTransfer.files);
              }}
              onPaste={(e) => addRefs(e.clipboardData.files)}
              className="mt-2 flex min-h-24 w-full flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border px-4 py-4 text-center transition-colors hover:bg-muted"
            >
              {refs.length === 0 ? (
                <>
                  <span className="text-sm font-medium">
                    {t("referenceChoose")}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {t("referenceFormats")}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {t("referenceDrag")}
                  </span>
                </>
              ) : (
                <span className="flex flex-wrap justify-center gap-2">
                  {refs.map((url) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={url}
                      src={url}
                      alt=""
                      className="size-16 rounded-lg border border-border object-cover"
                    />
                  ))}
                </span>
              )}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              hidden
              onChange={(e) => addRefs(e.target.files)}
            />
          </div>

          <div className="space-y-5">
            <div>
              <p className={labelClass}>{t("aspect")}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {aspects.map((a) => (
                  <button
                    key={a}
                    type="button"
                    aria-pressed={aspect === a}
                    onClick={() => setAspect(a)}
                    className={chip(aspect === a)}
                  >
                    {a === "auto" ? t("auto") : a}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className={labelClass}>{t("resolution")}</p>
              <div className="mt-2 flex gap-1.5">
                {(kind === "image"
                  ? imageResolutions
                  : videoResolutions
                ).map((r) => (
                  <button
                    key={r}
                    type="button"
                    aria-pressed={resolution === r}
                    onClick={() => setResolution(r)}
                    className={chip(resolution === r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            {kind === "video" && (
              <div>
                <p className={labelClass}>{t("duration")}</p>
                <div className="mt-2 flex gap-1.5">
                  {durations.map((d) => (
                    <button
                      key={d}
                      type="button"
                      aria-pressed={duration === d}
                      onClick={() => setDuration(d)}
                      className={chip(duration === d)}
                    >
                      {t("seconds", { n: d })}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={generate}
            disabled={generating || prompt.trim() === ""}
            className="h-11 rounded-md bg-primary px-8 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {generating ? t("generating") : t("generate")}
          </button>
          <span className="font-mono text-xs text-muted-foreground">
            {t("creditsUsd", { credits, usd: (credits * 0.018).toFixed(3) })}
          </span>
          <span className="flex items-center gap-2 text-xs text-muted-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {t("mockNote")}
          </span>
        </div>
      </div>

      {/* Recent tasks / creations */}
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold">{t("recentTasks")}</h2>
          {tasks.length === 0 ? (
            <div className="mt-3 rounded-xl border border-dashed border-border px-5 py-8">
              <p className="font-medium">{t("recentEmpty")}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t("recentHint")}
              </p>
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-border border-y border-border">
              {tasks.map((task) => (
                <li key={task.id} className="flex items-center gap-4 py-3">
                  <span
                    aria-hidden
                    className="flex h-12 w-16 shrink-0 items-center justify-center rounded-md font-mono text-[9px] tracking-widest text-white/90 uppercase"
                    style={{ backgroundColor: `hsl(40 6% ${task.tone}%)` }}
                  >
                    {t("mockBadge")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm">
                      {task.prompt}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {task.model} · {task.aspect} · {task.detail}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <h2 className="text-lg font-semibold">
            {t("creations")}{" "}
            <span className="font-mono text-sm text-muted-foreground">
              {tasks.length}
            </span>
          </h2>
          {tasks.length === 0 ? (
            <p className="mt-3 rounded-xl border border-dashed border-border px-5 py-8 text-sm text-muted-foreground">
              {t("noCreations")}
            </p>
          ) : (
            <div className="mt-3 grid grid-cols-3 gap-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex aspect-square items-end rounded-xl border border-border p-2.5"
                  style={{ backgroundColor: `hsl(40 6% ${task.tone}%)` }}
                >
                  <span className="font-mono text-[9px] tracking-widest text-white/90 uppercase">
                    {t("mockBadge")} · {task.kind}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Gallery directions */}
      {directions.length > 0 && (
      <div className="mt-16">
        <p className={labelClass}>{t("galleryEyebrow")}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          {t("galleryHeadline")}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("galleryHint")}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {directions.map((d) => (
            <button
              key={d.title}
              type="button"
              onClick={() => {
                switchKind(d.kind);
                setPrompt(d.prompt);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group overflow-hidden rounded-xl border border-border bg-surface text-left"
            >
              <span
                aria-hidden
                className="block aspect-[4/3] w-full"
                style={{ backgroundColor: `hsl(40 6% ${d.tone}%)` }}
              />
              <span className="block px-4 py-3">
                <span className="block text-sm font-medium group-hover:underline">
                  {d.title}
                </span>
                <span className="mt-0.5 block font-mono text-[11px] text-muted-foreground uppercase">
                  {t(d.kind)}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
      )}
    </div>
  );
}
