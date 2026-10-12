import { industries } from "@/content/industries";
import { services } from "@/content/services";
import type { TIconName, TIndustry, TService } from "@/content/types";
import { A, O } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import {
	CASE_STUDY_LINK_KIND,
	type TCaseStudyIndustryLink,
	type TCaseStudyLink,
	type TCaseStudyLinkKind,
	type TCaseStudyServiceLink,
} from "./types";

export type TFitCard = {
	href: string;
	kind: TCaseStudyLinkKind;
	name: string;
	icon: TIconName;
};

const serviceCard = (link: TCaseStudyServiceLink): TFitCard | undefined =>
	O.toUndefined(
		O.map(
			A.find(
				services,
				(service: TService): boolean => service.slug === link.slug,
			),
			(service: TService): TFitCard => ({
				href: link.href,
				kind: link.kind,
				name: service.name,
				icon: service.icon,
			}),
		),
	);

const industryCard = (link: TCaseStudyIndustryLink): TFitCard | undefined =>
	O.toUndefined(
		O.map(
			A.find(
				industries,
				(industry: TIndustry): boolean => industry.slug === link.slug,
			),
			(industry: TIndustry): TFitCard => ({
				href: link.href,
				kind: link.kind,
				name: industry.name,
				icon: industry.icon,
			}),
		),
	);

export const fitCards = (
	links: readonly TCaseStudyLink[],
): readonly TFitCard[] =>
	A.filterMap(links, (link: TCaseStudyLink): TFitCard | undefined =>
		match(link)
			.with({ kind: CASE_STUDY_LINK_KIND.SERVICE }, serviceCard)
			.with({ kind: CASE_STUDY_LINK_KIND.INDUSTRY }, industryCard)
			.with({ kind: CASE_STUDY_LINK_KIND.CONTACT }, (): undefined => undefined)
			.exhaustive(),
	);
