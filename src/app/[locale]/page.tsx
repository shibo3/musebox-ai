import { getTranslations, setRequestLocale } from "next-intl/server";
import { Generator, type Direction } from "@/components/generator";
import { catalogueModels } from "@/data/models";
import { Link } from "@/i18n/navigation";

/**
 * Homepage: generator-first, following the structure of consumer AI
 * generator sites (prompt panel up front, recent tasks, gallery
 * directions, overview, model index). All copy, models and design
 * are MUSEBOX's own; generation is a labelled mock until Phase 4.
 */

const directions: Record<string, Direction[]> = {
  en: [
    { title: "Fashion close-up", kind: "image", prompt: "A ceramic teapot on a linen cloth, window light from the left, shot on medium format film", tone: 32 },
    { title: "Selfie vlog", kind: "image", prompt: "Close-up portrait by a window at dusk, soft directional light, shallow depth of field, natural skin texture", tone: 24 },
    { title: "Cinematic story", kind: "video", prompt: "Slow dolly through a rainy neon street at night, reflections on wet pavement, cinematic grade", tone: 20 },
    { title: "Boyfriend POV", kind: "video", prompt: "Handheld selfie vlog walking through a morning market, natural light, lively background", tone: 42 },
    { title: "Transitions & outfit change", kind: "image", prompt: "Minimal exhibition poster, bold typography, one orange shape on off-white, lots of negative space", tone: 58 },
    { title: "Documentary & landscapes", kind: "image", prompt: "Scandinavian living room, oak and linen, morning sun through sheer curtains, architectural photo", tone: 48 },
    { title: "80s & 90s retro", kind: "video", prompt: "1980s home video of a coastal road trip, grain, faded colors", tone: 36 },
    { title: "Oriental aesthetics", kind: "image", prompt: "Overhead shot of hand-pulled noodles in chili oil, steam rising, dark wooden table", tone: 28 },
  ],
  "zh-CN": [
    { title: "时尚特写", kind: "image", prompt: "亚麻布上的陶瓷茶壶，左侧窗光，中画幅胶片质感", tone: 32 },
    { title: "自拍 vlog", kind: "image", prompt: "黄昏窗边的人像特写，柔和的侧光，浅景深，自然的皮肤质感", tone: 24 },
    { title: "电影剧情", kind: "video", prompt: "雨夜霓虹街道缓慢推镜，湿地面反光，电影调色", tone: 20 },
    { title: "男友视角", kind: "video", prompt: "手持自拍 vlog 穿过清晨市集，自然光，背景热闹", tone: 42 },
    { title: "转场换装", kind: "image", prompt: "极简展览海报，粗体排版，米白底上一块橙色图形，大量留白", tone: 58 },
    { title: "纪录片与风景", kind: "image", prompt: "北欧风客厅，橡木与亚麻，清晨阳光透过纱帘，建筑摄影", tone: 48 },
    { title: "80/90 年代复古", kind: "video", prompt: "80 年代家庭录像风格的海边公路旅行，颗粒感，褪色色彩", tone: 36 },
    { title: "国风美学", kind: "image", prompt: "俯拍红油手擀面，热气升腾，深色木桌", tone: 28 },
  ],
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Generator");
  const home = await getTranslations("Home");

  return (
    <>
      <div className="border-b border-border bg-muted">
        <p className="container-page py-2 text-center font-mono text-xs text-muted-foreground">
          {t("announce")}
        </p>
      </div>

      <section className="container-page pt-12 pb-6 sm:pt-16">
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {t("headline")}
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          {t("subhead")}
        </p>
      </section>

      <section className="container-page">
        <Generator directions={directions[locale] ?? directions.en} />
      </section>

      <section className="container-page py-16">
        <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
          {t("overviewEyebrow")}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          {t("overviewHeadline")}
        </h2>
        <div className="mt-3 max-w-2xl space-y-3 text-[15px] leading-relaxed text-muted-foreground">
          <p>{t("overviewBody")}</p>
          <p>{t("overviewBody2")}</p>
          <p>{t("overviewBody3")}</p>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            {home("modelIndex")}
          </h2>
          <Link
            href="/models"
            className="shrink-0 text-sm font-medium underline decoration-accent underline-offset-4"
          >
            {home("browseCatalogue")}
          </Link>
        </div>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {home("catalogueNote")}
        </p>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {catalogueModels.map((m) => (
            <li key={m.slug} className="flex items-baseline gap-4 py-3 text-sm">
              <span className="w-36 shrink-0 font-medium">{m.name}</span>
              <span className="flex-1 text-muted-foreground">{m.provider}</span>
              <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                {m.kind}
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                {home("planned")}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
