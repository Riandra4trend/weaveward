import type { TArticle, TTocItem } from "@/content/types";
import { ARTICLE_MESSAGE } from "@/messages";
import { anchorPath, ROUTE, servicePath } from "@/shared/routes";
import { A, S } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { ARTICLE_DOM_ID } from "../_constants/article-dom";
import styles from "../blog.module.css";

export type TArticleSidebarProps = {
	article: TArticle;
};

const serviceHref = (service: string): string =>
	S.isEmpty(service) ? ROUTE.SERVICES : servicePath(service);

export const ArticleSidebar: FC<TArticleSidebarProps> = (
	props,
): ReactElement => (
	<aside
		className={styles.sidebar}
		aria-label={ARTICLE_MESSAGE.ARTICLE_NAVIGATION}
	>
		<h2 id={ARTICLE_DOM_ID.TOC_HEADING}>{ARTICLE_MESSAGE.ON_THIS_PAGE}</h2>
		<nav className={styles.toc} aria-labelledby={ARTICLE_DOM_ID.TOC_HEADING}>
			{A.map(
				props.article.toc,
				(item: TTocItem): ReactElement => (
					<a key={item.id} href={anchorPath(item.id)}>
						{item.text}
					</a>
				),
			)}
		</nav>
		<div className={styles.sidebarCta}>
			<h3>{ARTICLE_MESSAGE.SIDEBAR_TITLE}</h3>
			<p>{ARTICLE_MESSAGE.SIDEBAR_BODY}</p>
			<Link href={serviceHref(props.article.service)} className="text-link">
				{ARTICLE_MESSAGE.SIDEBAR_LINK}
			</Link>
		</div>
	</aside>
);
