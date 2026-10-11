import { notFound, redirect } from "next/navigation";
import { getArticles } from "@/lib/content";

export const dynamicParams = false;

function slugify(value: string) { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

export async function generateStaticParams() { return [...new Set((await getArticles()).flatMap((article) => article.tags.map(slugify)))].map((tag) => ({ tag })); }

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  const match = (await getArticles()).flatMap((article) => article.tags).find((value) => slugify(value) === tag || value.toLowerCase() === tag.toLowerCase());
  if (!match) notFound();
  redirect(`/blog?tag=${encodeURIComponent(match)}`);
}
