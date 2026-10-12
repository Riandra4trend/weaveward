import { notFound, redirect } from "next/navigation";
import { getArticles } from "@/lib/content";
import { connection } from "next/server";

export const dynamicParams = true;

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  await connection();
  const { category } = await params;
  if (!(await getArticles()).some((article) => article.categorySlug === category)) notFound();
  redirect(`/blog?category=${encodeURIComponent(category)}`);
}
