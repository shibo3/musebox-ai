import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const prompts: Record<string, Array<{ title: string; kind: string; prompt: string; tone: number }>> = {
  en: [
    { title: "Window-light portrait", kind: "image", prompt: "Close-up portrait by a window at dusk, soft directional light, shallow depth of field", tone: 24 },
    { title: "Rainy neon street", kind: "video", prompt: "Slow dolly through a rainy neon street at night, reflections on wet pavement", tone: 20 },
    { title: "Ceramic product shot", kind: "image", prompt: "A ceramic teapot on a linen cloth, window light from the left, medium format film", tone: 32 },
    { title: "Morning market vlog", kind: "video", prompt: "Handheld selfie vlog walking through a morning market, natural light", tone: 42 },
    { title: "Minimal poster", kind: "image", prompt: "Minimal exhibition poster, bold typography, one orange shape on off-white", tone: 58 },
    { title: "Scandinavian interior", kind: "image", prompt: "Scandinavian living room, oak and linen, morning sun through sheer curtains", tone: 48 },
    { title: "Retro road trip", kind: "video", prompt: "1980s home video of a coastal road trip, grain, faded colors", tone: 36 },
    { title: "Noodles overhead", kind: "image", prompt: "Overhead shot of hand-pulled noodles in chili oil, steam rising, dark wooden table", tone: 28 },
  ],
  "zh-CN": [
    { title: "窗光人像", kind: "image", prompt: "黄昏窗边的人像特写，柔和的侧光，浅景深", tone: 24 },
    { title: "雨夜霓虹街", kind: "video", prompt: "雨夜霓虹街道缓慢推镜，湿地面反光", tone: 20 },
    { title: "陶瓷产品图", kind: "image", prompt: "亚麻布上的陶瓷茶壶，左侧窗光，中画幅胶片质感", tone: 32 },
    { title: "清晨市集 vlog", kind: "video", prompt: "手持自拍 vlog 穿过清晨市集，自然光", tone: 42 },
    { title: "极简海报", kind: "image", prompt: "极简展览海报，粗体排版，米白底上一块橙色图形", tone: 58 },
    { title: "北欧室内", kind: "image", prompt: "北欧风客厅，橡木与亚麻，清晨阳光透过纱帘", tone: 48 },
    { title: "复古公路旅行", kind: "video", prompt: "80 年代家庭录像风格的海边公路旅行，颗粒感，褪色色彩", tone: 36 },
    { title: "俯拍面条", kind: "image", prompt: "俯拍红油手擀面，热气升腾，深色木桌", tone: 28 },
  ],
};

export default async function PromptsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Pages");
  const items = prompts[locale] ?? prompts.en;

  return (
    <section className="container-page py-12 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {t("promptsHeadline")}
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
        {t("promptsIntro")}
      </p>
      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {items.map((item) => (
          <Link
            key={item.title}
            href="/"
            className="group overflow-hidden rounded-xl border border-border bg-surface"
          >
            <span
              aria-hidden
              className="block aspect-[4/3] w-full"
              style={{ backgroundColor: `hsl(40 6% ${item.tone}%)` }}
            />
            <span className="block px-4 py-3">
              <span className="block text-sm font-medium group-hover:underline">
                {item.title}
              </span>
              <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted-foreground">
                {item.prompt}
              </span>
              <span className="mt-1.5 block font-mono text-[11px] text-muted-foreground uppercase">
                {item.kind}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
