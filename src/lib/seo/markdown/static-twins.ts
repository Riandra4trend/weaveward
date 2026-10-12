import "server-only";

import { industries } from "@/content/industries";
import { services } from "@/content/services";
import type { TCaseStudy, TIndustry, TService } from "@/content/types";
import {
	caseStudySources,
	PRERENDERED_CASE_STUDIES,
	type TCaseStudySource,
} from "@/lib/content";
import {
	industryPath,
	MARKDOWN_INDEX_SEGMENT,
	PATH_SEPARATOR,
	ROUTE,
	servicePath,
	workPath,
} from "@/shared/routes";
import { A, O, S } from "@mobily/ts-belt";
import { caseStudyMarkdown } from "./case-study";
import {
	industriesIndexMarkdown,
	servicesIndexMarkdown,
	workIndexMarkdown,
} from "./catalog";
import { aboutMarkdown, homeMarkdown } from "./company";
import { contactMarkdown } from "./contact";
import type { TMarkdownDocument } from "./document";
import { industryMarkdown } from "./industry";
import { privacyMarkdown, termsMarkdown } from "./legal";
import { serviceMarkdown } from "./service";

export type TStaticTwin = {
	path: string;
	build: () => TMarkdownDocument;
};

const studies = (): readonly TCaseStudy[] => PRERENDERED_CASE_STUDIES;

const serviceTwin = (service: TService): TStaticTwin => ({
	path: servicePath(service.slug),
	build: (): TMarkdownDocument => serviceMarkdown(service, studies()),
});

const industryTwin = (industry: TIndustry): TStaticTwin => ({
	path: industryPath(industry.slug),
	build: (): TMarkdownDocument => industryMarkdown(industry, studies()),
});

const studyTwin = (source: TCaseStudySource): TStaticTwin => ({
	path: workPath(source.study.slug),
	build: (): TMarkdownDocument =>
		caseStudyMarkdown(source.study, source.markdown),
});

export const staticTwins = (): readonly TStaticTwin[] => [
	{ path: ROUTE.HOME, build: homeMarkdown },
	{ path: ROUTE.ABOUT, build: aboutMarkdown },
	{ path: ROUTE.CONTACT, build: contactMarkdown },
	{ path: ROUTE.SERVICES, build: servicesIndexMarkdown },
	{ path: ROUTE.INDUSTRIES, build: industriesIndexMarkdown },
	{
		path: ROUTE.WORK,
		build: (): TMarkdownDocument => workIndexMarkdown(studies()),
	},
	{ path: ROUTE.PRIVACY, build: privacyMarkdown },
	{ path: ROUTE.TERMS, build: termsMarkdown },
	...A.map(services, serviceTwin),
	...A.map(industries, industryTwin),
	...A.map(caseStudySources(), studyTwin),
];

export const twinSegments = (path: string): string[] =>
	path === ROUTE.HOME
		? [MARKDOWN_INDEX_SEGMENT]
		: [...S.split(S.sliceToEnd(path, PATH_SEPARATOR.length), PATH_SEPARATOR)];

export const twinPath = (segments: readonly string[]): string => {
	const joined = A.join(segments, PATH_SEPARATOR);
	return joined === MARKDOWN_INDEX_SEGMENT
		? ROUTE.HOME
		: `${PATH_SEPARATOR}${joined}`;
};

export const findStaticTwin = (
	segments: readonly string[],
): TStaticTwin | undefined =>
	O.toUndefined(
		A.find(
			staticTwins(),
			(twin: TStaticTwin): boolean => twin.path === twinPath(segments),
		),
	);
