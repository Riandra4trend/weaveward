import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { getArticle, getArticles } from "@/lib/content";
import { ARTICLE_MESSAGE } from "@/messages";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { FC, ReactElement } from "react";
import { ArticleContent } from "../_components/article-content";
import { ArticleHeader } from "../_components/article-header";
import { ArticleSidebar } from "../_components/article-sidebar";
import { RelatedArticles } from "../_components/related-articles";
import { articleMetadata } from "../_utils/article-metadata";
import { articleJsonLd } from "../_utils/article-schema";
import { relatedArticles } from "../_utils/article-selection";
import styles from "../blog.module.css";

type TArticleParams = {
	slug: string;
};

type TArticlePageProps = {
	params: Promise<TArticleParams>;
};

export const dynamicParams = true;

export const generateMetadata = async (
	props: TArticlePageProps,
): Promise<Metadata> => {
	await connection();
	const params = await props.params;
	const article = await getArticle(params.slug);
	return article ? articleMetadata(article) : {};
};

const ArticlePage: FC<TArticlePageProps> = async (
	props,
): Promise<ReactElement> => {
	await connection();
	const params = await props.params;
	const article = await getArticle(params.slug);
	if (!article) notFound();
	const related = relatedArticles(await getArticles(), article);
	return (
		<>
			<JsonLd data={articleJsonLd(article)} />
			<ArticleHeader article={article} />
			<section className="section">
				<div className="container">
					<div className={styles.articleGrid}>
						<ArticleContent article={article} />
						<ArticleSidebar article={article} />
					</div>
				</div>
			</section>
			<RelatedArticles articles={related} />
			<CtaBand
				title={ARTICLE_MESSAGE.ARTICLE_CTA_TITLE}
				description={ARTICLE_MESSAGE.ARTICLE_CTA_DESCRIPTION}
			/>
		</>
	);
};

export default ArticlePage;
