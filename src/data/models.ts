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
  /** One concrete capability line, no marketing adjectives. */
  note: string;
  status: "planned";
}

export const catalogueModels: CatalogueModel[] = [
  {
    slug: "flux-1-pro",
    name: "FLUX.1 Pro",
    provider: "Black Forest Labs",
    kind: "image",
    note: "Text to image, up to 2K",
    status: "planned",
  },
  {
    slug: "imagen-4",
    name: "Imagen 4",
    provider: "Google",
    kind: "image",
    note: "Text to image, strong typography",
    status: "planned",
  },
  {
    slug: "gpt-image",
    name: "GPT Image",
    provider: "OpenAI",
    kind: "image",
    note: "Generate and edit in one model",
    status: "planned",
  },
  {
    slug: "seedream",
    name: "Seedream",
    provider: "ByteDance",
    kind: "image",
    note: "Text to image, fast drafts",
    status: "planned",
  },
  {
    slug: "veo-3",
    name: "Veo 3",
    provider: "Google",
    kind: "video",
    note: "Text to video with native audio",
    status: "planned",
  },
  {
    slug: "kling-2",
    name: "Kling 2",
    provider: "Kuaishou",
    kind: "video",
    note: "Image to video, camera control",
    status: "planned",
  },
  {
    slug: "runway-gen-4",
    name: "Gen-4",
    provider: "Runway",
    kind: "video",
    note: "Image to video, character consistency",
    status: "planned",
  },
  {
    slug: "seedance",
    name: "Seedance",
    provider: "ByteDance",
    kind: "video",
    note: "Multi-shot text to video",
    status: "planned",
  },
];
