import "server-only";
import { A, G, pipe, S } from "@mobily/ts-belt";
import manifest from "@/content/generated.json";
import { site } from "@/content/site";
import { CMS_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { CMS_ARTICLE_STATUS } from "./constants";
import { seedId } from "./ids";
import type { TCmsArticle } from "./types";

type TManifestData = Record<string, unknown>;

type TManifestArticle = (typeof manifest.articles)[number];

type TSeedThumbnail = {
	src: string;
	alt: string;
};

const EDITORIAL_FOLDER = "/editorial/";
const PNG_EXTENSION = ".png";
const AMPERSAND = /&/g;
const AMPERSAND_WORD = "and";
const NON_ALPHANUMERIC = /[^a-z0-9]+/g;
const SLUG_SEPARATOR = "-";
const EDGE_SEPARATORS = /^-|-$/g;
const DAY_LENGTH = 10;
const MIDNIGHT_UTC = "T00:00:00.000Z";

const ASSETS: readonly string[] = manifest.assets;

export const hasSiteAsset = (path: string): boolean => A.includes(ASSETS, path);

const textOf = (value: unknown): string => (G.isString(value) ? value : "");

const editorialSlug = (category: string): string =>
	pipe(
		category,
		S.toLowerCase,
		S.replaceByRe(AMPERSAND, AMPERSAND_WORD),
		S.replaceByRe(NON_ALPHANUMERIC, SLUG_SEPARATOR),
		S.replaceByRe(EDGE_SEPARATORS, ""),
	);

const illustrationAlt = (subject: string): string =>
	`${subject} ${CMS_MESSAGE.SHARED.ILLUSTRATION}`;

const seedThumbnail = (data: TManifestData): TSeedThumbnail => {
	const raw = textOf(data.thumbnail);
	const category = textOf(data.category);
	const editorial = `${EDITORIAL_FOLDER}${editorialSlug(category)}${PNG_EXTENSION}`;
	if (raw && raw !== ROUTE.BRAND_SOCIAL && hasSiteAsset(raw)) {
		return {
			src: raw,
			alt: textOf(data.thumbnailAlt) || illustrationAlt(textOf(data.title)),
		};
	}
	return {
		src: hasSiteAsset(editorial) ? editorial : ROUTE.BRAND_SOCIAL,
		alt: illustrationAlt(category || site.name),
	};
};

const seedTags = (value: unknown): string[] =>
	G.isArray(value) ? [...A.filter(value, G.isString)] : [];

const seedArticle = (entry: TManifestArticle): TCmsArticle => {
	const data = entry.data as TManifestData;
	const slug = textOf(data.slug);
	const date = S.slice(textOf(data.date), 0, DAY_LENGTH);
	const instant = date ? `${date}${MIDNIGHT_UTC}` : null;
	const thumbnail = seedThumbnail(data);
	return {
		id: seedId(slug),
		sourceSlug: slug,
		version: 0,
		title: textOf(data.title),
		slug,
		bodyMarkdown: entry.content,
		excerpt: textOf(data.excerpt),
		category: textOf(data.category),
		tags: seedTags(data.tags),
		service: textOf(data.service),
		thumbnail: thumbnail.src,
		thumbnailAlt: thumbnail.alt,
		metaTitle: textOf(data.metaTitle),
		metaDescription: textOf(data.metaDescription),
		status: CMS_ARTICLE_STATUS.PUBLISHED,
		publishedAt: instant,
		date,
		updatedAt: instant ?? "",
		...(G.isNumber(data.topicYear) ? { topicYear: data.topicYear } : {}),
	};
};

export const cmsSeeds = (): TCmsArticle[] => [
	...A.map(manifest.articles, seedArticle),
];
