import { notFound, redirect } from "next/navigation";
import { getArticles } from "@/lib/content";

export const dynamicParams = false;

export async function generateStaticParams() { return [...new Set((await getArticles()).map((article) => article.categorySlug))].map((category) => ({ category })); }

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!(await getArticles()).some((article) => article.categorySlug === category)) notFound();
  redirect(`/blog?category=${encodeURIComponent(category)}`);
}
