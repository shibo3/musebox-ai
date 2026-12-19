/**
 * Static model catalogue preview.
 *
 * These are the models MUSEBOX AI plans to aggregate first. Nothing here
 * is live yet: status stays "planned" until a provider adapter ships
 * (Phase 4 in docs/TASKS.md), so the UI never implies availability
 * that does not exist.
 */
export interface CatalogueModel {
  slug: string;
  name: string;
  provider: string;
  kind: "image" | "video";
  /** Capability line lives in src/messages/*.json (ModelNotes.<slug>). */
  status: "planned";
  /** Planned credit price shown in the catalogue. */
  credits: string;
}

export const catalogueModels: CatalogueModel[] = [
  {
    slug: "flux-1-pro",
    name: "FLUX.1 Pro",
    provider: "Black Forest Labs",
    kind: "image",
    status: "planned",
    credits: "2",
  },
  {
    slug: "imagen-4",
    name: "Imagen 4",
    provider: "Google",
    kind: "image",
    status: "planned",
    credits: "2",
  },
  {
    slug: "gpt-image",
    name: "GPT Image",
    provider: "OpenAI",
    kind: "image",
    status: "planned",
    credits: "3",
  },
  {
    slug: "seedream",
    name: "Seedream",
    provider: "ByteDance",
    kind: "image",
    status: "planned",
    credits: "1",
  },
  {
    slug: "veo-3",
    name: "Veo 3",
    provider: "Google",
    kind: "video",
    status: "planned",
    credits: "15",
  },
  {
    slug: "kling-2",
    name: "Kling 2",
    provider: "Kuaishou",
    kind: "video",
    status: "planned",
    credits: "10",
  },
  {
    slug: "runway-gen-4",
    name: "Gen-4",
    provider: "Runway",
    kind: "video",
    status: "planned",
    credits: "12",
  },
  {
    slug: "seedance",
    name: "Seedance",
    provider: "ByteDance",
    kind: "video",
    status: "planned",
    credits: "8",
  },
];
