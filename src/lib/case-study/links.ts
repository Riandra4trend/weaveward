import {
	INDUSTRY_SLUGS,
	SERVICE_SLUGS,
	type TIndustrySlug,
	type TServiceSlug,
} from "@/content/types";
import { HTML_TAG } from "@/lib/markdown/constants";
import { isElement, plainText, propertyText } from "@/lib/markdown/hast";
import { industryPath, ROUTE, servicePath } from "@/shared/routes";
import { A, O } from "@mobily/ts-belt";
import type { Element, ElementContent } from "hast";
import { CASE_STUDY_LINK_KIND, type TCaseStudyLink } from "./types";

const HREF_PROPERTY = "href";

const anchors = (nodes: readonly ElementContent[]): readonly Element[] =>
	A.flat(
		A.map(nodes, (node: ElementContent): readonly Element[] =>
			isElement(node)
				? [
						...(isElement(node, HTML_TAG.A) ? [node] : []),
						...anchors(node.children),
					]
				: [],
		),
	);

const serviceLink = (href: string, label: string): TCaseStudyLink | undefined =>
	O.toUndefined(
		O.map(
			A.find(
				SERVICE_SLUGS,
				(slug: TServiceSlug): boolean => servicePath(slug) === href,
			),
			(slug: TServiceSlug): TCaseStudyLink => ({
				kind: CASE_STUDY_LINK_KIND.SERVICE,
				href,
				label,
				slug,
			}),
		),
	);

const industryLink = (
	href: string,
	label: string,
): TCaseStudyLink | undefined =>
	O.toUndefined(
		O.map(
			A.find(
				INDUSTRY_SLUGS,
				(slug: TIndustrySlug): boolean => industryPath(slug) === href,
			),
			(slug: TIndustrySlug): TCaseStudyLink => ({
				kind: CASE_STUDY_LINK_KIND.INDUSTRY,
				href,
				label,
				slug,
			}),
		),
	);

const contactLink = (
	href: string,
	label: string,
): TCaseStudyLink | undefined =>
	href === ROUTE.CONTACT
		? { kind: CASE_STUDY_LINK_KIND.CONTACT, href, label }
		: undefined;

const toLink = (anchor: Element): TCaseStudyLink | undefined => {
	const href = propertyText(anchor, HREF_PROPERTY);
	const label = plainText(anchor);
	return (
		serviceLink(href, label) ??
		industryLink(href, label) ??
		contactLink(href, label)
	);
};

export const sectionLinks = (
	nodes: readonly ElementContent[],
): readonly TCaseStudyLink[] =>
	A.uniqBy(
		A.filterMap(anchors(nodes), toLink),
		(link: TCaseStudyLink): string => link.href,
	);
