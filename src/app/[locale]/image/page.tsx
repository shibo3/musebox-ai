import { setRequestLocale } from "next-intl/server";
import { StudioPageView } from "@/components/studio-page";

export default async function ImagePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <StudioPageView kind="image" />;
}
