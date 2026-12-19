import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

interface Topic {
  title: string;
  count: number;
  description: string;
  tone: number;
}

const topics: Record<string, Topic[]> = {
  en: [
    { title: "Fashion Close-Up Videos", count: 13, description: "Cinematic fashion and portrait close-ups with editorial lighting and expressive macro camera work.", tone: 24 },
    { title: "Selfie Vlog Videos", count: 41, description: "Realistic front-camera selfie and everyday vlog prompts with natural handheld motion and candid lighting.", tone: 42 },
    { title: "Boyfriend POV Videos", count: 18, description: "First-person POV prompts with natural eye contact and cozy everyday date moments.", tone: 36 },
    { title: "80s & 90s Retro Video", count: 14, description: "Nostalgic retro video prompts in the style of home camcorders and faded film.", tone: 30 },
    { title: "Transitions & Outfit Changes", count: 5, description: "Seamless one-take transitions and instant outfit changes built for short videos.", tone: 52 },
    { title: "Cinematic Story & Drama", count: 7, description: "Film-grade prompts for dramatic storytelling and expressive character acting.", tone: 20 },
    { title: "Dance & Choreography", count: 3, description: "Dance routines with smooth body motion and rhythmic camera tracking.", tone: 46 },
    { title: "Documentary & Landscapes", count: 5, description: "Aerial landscapes, city timelapses and documentary-style cinematography.", tone: 56 },
    { title: "Oriental Aesthetics", count: 2, description: "Hanfu and classical Oriental aesthetics with flowing fabrics and poetic lighting.", tone: 28 },
  ],
  "zh-CN": [
    { title: "时尚特写视频", count: 13, description: "电影感时尚与人像特写，编辑式布光与微距运镜。", tone: 24 },
    { title: "自拍 vlog 视频", count: 41, description: "写实的前置自拍与日常 vlog，自然手持感与抓拍光线。", tone: 42 },
    { title: "男友视角视频", count: 18, description: "第一人称视角，自然眼神接触与日常约会氛围。", tone: 36 },
    { title: "80/90 年代复古视频", count: 14, description: "家庭摄像机与褪色胶片风格的怀旧视频提示词。", tone: 30 },
    { title: "转场与换装", count: 5, description: "一镜到底的无缝转场与瞬间换装，为短视频而生。", tone: 52 },
    { title: "电影剧情", count: 7, description: "电影级叙事与富有表现力的人物表演。", tone: 20 },
    { title: "舞蹈编排", count: 3, description: "流畅的身体动作与节奏感运镜跟随。", tone: 46 },
    { title: "纪录片与风景", count: 5, description: "航拍风景、城市延时与纪录片式摄影。", tone: 56 },
    { title: "国风美学", count: 2, description: "汉服与古典东方美学，飘逸衣料与诗意光线。", tone: 28 },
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
  const items = topics[locale] ?? topics.en;

  return (
    <section className="container-page py-12 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {t("promptsHeadline")}
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
        {t("promptsIntro")}
      </p>

      <h2 className="mt-12 text-2xl font-semibold tracking-tight">
        {t("featuredTopics")}
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((topic) => (
          <Link
            key={topic.title}
            href="/"
            className="group overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <span
              aria-hidden
              className="flex aspect-[16/9] w-full items-end p-3"
              style={{ backgroundColor: `hsl(40 6% ${topic.tone}%)` }}
            >
              <span className="rounded border border-white/40 px-1.5 py-0.5 font-mono text-[10px] tracking-widest text-white/90 uppercase">
                {t("examples", { n: topic.count })}
              </span>
            </span>
            <span className="block px-5 py-4">
              <span className="block font-medium group-hover:underline">
                {topic.title}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                {topic.description}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
