import { getArticles } from "@/lib/content";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import type { FC, ReactElement } from "react";
import { ARTICLE_QUERY } from "../../_constants/article-query";
import { articleFilterPath } from "../../_utils/article-query";
import { hasCategory } from "../../_utils/article-selection";

type TCategoryParams = {
	category: string;
};

type TCategoryPageProps = {
	params: Promise<TCategoryParams>;
};

export const dynamicParams = true;

const CategoryPage: FC<TCategoryPageProps> = async (
	props,
): Promise<ReactElement> => {
	await connection();
	const params = await props.params;
	if (!hasCategory(await getArticles(), params.category)) notFound();
	redirect(articleFilterPath(ARTICLE_QUERY.CATEGORY, params.category));
};

export default CategoryPage;
