import { ARTICLE_MESSAGE, SEO_MESSAGE } from "@/messages";
import { MEDIA_TYPE } from "@/shared/http";
import { markdownPath, ROUTE } from "@/shared/routes";
import type { Metadata } from "next";

export type TAlternates = NonNullable<Metadata["alternates"]>;

export type TAlternateTypes = NonNullable<TAlternates["types"]>;

export const siteAlternateTypes = (): TAlternateTypes => ({
	[MEDIA_TYPE.RSS]: [{ url: ROUTE.RSS, title: ARTICLE_MESSAGE.RSS_TITLE }],
	[MEDIA_TYPE.JSON_FEED]: [
		{ url: ROUTE.FEED_JSON, title: SEO_MESSAGE.JSON_FEED_TITLE },
	],
	[MEDIA_TYPE.PLAIN_TEXT]: [{ url: ROUTE.LLMS, title: SEO_MESSAGE.LLMS.TITLE }],
});

export const canonicalAlternates = (path: string): TAlternates => ({
	canonical: path,
	types: siteAlternateTypes(),
});

export const pageAlternates = (path: string): TAlternates => ({
	canonical: path,
	types: {
		...siteAlternateTypes(),
		[MEDIA_TYPE.MARKDOWN]: markdownPath(path),
	},
});
