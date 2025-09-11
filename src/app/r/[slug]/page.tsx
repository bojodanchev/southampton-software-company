import { notFound, redirect } from "next/navigation";

const slugToUrl: Record<string, string> = {
  "bunker-tracker": "https://bombshelter-bul.vercel.app/",
  "svarka-online": "https://svarka-modern.vercel.app/",
  "thumbmagic-ai": "https://thumbmagic-ai.vercel.app/",
  "musician": "https://musician-whopapp.vercel.app/",
  "before-after-embed": "https://before-after-embed.vercel.app/",
  "ai-content-engine": "https://ai-content-engine.vercel.app/",
};

export default async function RedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const targetUrl = slugToUrl[slug];
  if (!targetUrl) {
    notFound();
  }
  redirect(targetUrl);
}


