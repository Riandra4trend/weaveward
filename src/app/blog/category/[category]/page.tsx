import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { articleCategory, getArticles } from "@/lib/content";
import { articleCategoryJsonLd } from "@/lib/seo/schema/pages";
import { ARTICLE_MESSAGE } from "@/messages";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { FC, ReactElement } from "react";
import { CategoryHero } from "../../_components/category-hero";
import { CategoryLibrary } from "../../_components/category-library";
import { articleCategoryMetadata } from "../../_utils/article-metadata";
import { categoryOptions } from "../../_utils/filter-articles";

type TCategoryParams = {
	category: string;
};

type TCategoryPageProps = {
	params: Promise<TCategoryParams>;
};

export const dynamicParams = true;

export const generateMetadata = async (
	props: TCategoryPageProps,
): Promise<Metadata> => {
	await connection();
	const params = await props.params;
	const category = articleCategory(await getArticles(), params.category);
	return category ? articleCategoryMetadata(category) : {};
};

const CategoryPage: FC<TCategoryPageProps> = async (
	props,
): Promise<ReactElement> => {
	await connection();
	const params = await props.params;
	const articles = await getArticles();
	const category = articleCategory(articles, params.category);
	if (!category) notFound();
	return (
		<>
			<JsonLd data={articleCategoryJsonLd(category)} />
			<CategoryHero category={category} />
			<CategoryLibrary
				category={category}
				categories={categoryOptions(articles)}
			/>
			<CtaBand
				title={ARTICLE_MESSAGE.LISTING_CTA_TITLE}
				description={ARTICLE_MESSAGE.LISTING_CTA_DESCRIPTION}
			/>
		</>
	);
};

export default CategoryPage;
