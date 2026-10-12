import { notFound, redirect } from "next/navigation";
import { getArticles } from "@/lib/content";
import { connection } from "next/server";

export const dynamicParams = true;

function slugify(value: string) { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  await connection();
  const { tag } = await params;
  const match = (await getArticles()).flatMap((article) => article.tags).find((value) => slugify(value) === tag || value.toLowerCase() === tag.toLowerCase());
  if (!match) notFound();
  redirect(`/blog?tag=${encodeURIComponent(match)}`);
}
