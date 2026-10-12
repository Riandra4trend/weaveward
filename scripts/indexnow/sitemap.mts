import { A, pipe, S } from "@mobily/ts-belt";
import { ROUTE } from "../../src/shared/routes";

export type TSitemapUrls = {
	accepted: readonly string[];
	skipped: readonly string[];
};

const LOCATION = /<loc>([^<]+)<\/loc>/g;

const XML_ENTITY: Readonly<Record<string, string>> = {
	"&amp;": "&",
	"&lt;": "<",
	"&gt;": ">",
	"&quot;": '"',
	"&apos;": "'",
};

const ENTITY = /&(?:amp|lt|gt|quot|apos);/g;

const EMPTY = "";

const FIRST_GROUP = 1;

const decodeXml = (value: string): string =>
	value.replace(
		ENTITY,
		(entity: string): string => XML_ENTITY[entity] ?? entity,
	);

const hostOf = (url: string): string => {
	try {
		return new URL(url).hostname;
	} catch {
		return EMPTY;
	}
};

export const sitemapUrl = (baseUrl: string): string =>
	`${baseUrl}${ROUTE.SITEMAP}`;

export const sitemapLocations = (xml: string): readonly string[] =>
	pipe(
		[...xml.matchAll(LOCATION)],
		A.map((found: RegExpMatchArray): string =>
			S.trim(decodeXml(found[FIRST_GROUP] ?? EMPTY)),
		),
		A.filter(S.isNotEmpty),
		A.uniq,
	);

export const splitByHost = (
	urls: readonly string[],
	host: string,
): TSitemapUrls => ({
	accepted: A.filter(urls, (url: string): boolean => hostOf(url) === host),
	skipped: A.reject(urls, (url: string): boolean => hostOf(url) === host),
});

export const fetchSitemapLocations = async (
	baseUrl: string,
): Promise<readonly string[]> => {
	const response = await fetch(sitemapUrl(baseUrl));
	if (!response.ok) {
		throw new Error(String(response.status));
	}
	return sitemapLocations(await response.text());
};
