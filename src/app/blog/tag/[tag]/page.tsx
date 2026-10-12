import { getArticles } from "@/lib/content";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import type { FC, ReactElement } from "react";
import { ARTICLE_QUERY } from "../../_constants/article-query";
import { articleFilterPath } from "../../_utils/article-query";
import { matchingTag } from "../../_utils/article-selection";

type TTagParams = {
	tag: string;
};

type TTagPageProps = {
	params: Promise<TTagParams>;
};

export const dynamicParams = true;

const TagPage: FC<TTagPageProps> = async (props): Promise<ReactElement> => {
	await connection();
	const params = await props.params;
	const tag = matchingTag(await getArticles(), params.tag);
	if (!tag) notFound();
	redirect(articleFilterPath(ARTICLE_QUERY.TAG, tag));
};

export default TagPage;
