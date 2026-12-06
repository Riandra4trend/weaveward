import type { TDiscoveryLinks } from "@/content/case-study-types";
import { WORK_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";

export type TDiscoveryFile = {
	href: string;
	label: string;
};

type TDiscoveryCandidate = {
	href?: string;
	label: string;
};

export const discoveryFiles = (
	links: TDiscoveryLinks | undefined,
): readonly TDiscoveryFile[] =>
	A.filterMap(
		[
			{ href: links?.llmsTxt, label: WORK_MESSAGE.DISCOVERY_LLMS_TXT },
			{ href: links?.llmsFullTxt, label: WORK_MESSAGE.DISCOVERY_LLMS_FULL_TXT },
			{ href: links?.sitemap, label: WORK_MESSAGE.DISCOVERY_SITEMAP },
			{ href: links?.robots, label: WORK_MESSAGE.DISCOVERY_ROBOTS },
		],
		(file: TDiscoveryCandidate): TDiscoveryFile | undefined =>
			file.href === undefined
				? undefined
				: { href: file.href, label: file.label },
	);

export const hasLlmsFiles = (links: TDiscoveryLinks | undefined): boolean =>
	links?.llmsTxt !== undefined || links?.llmsFullTxt !== undefined;
