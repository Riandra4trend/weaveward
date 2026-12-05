import type { TDiscoveryLinks } from "@/content/case-study-types";
import { D, G } from "@mobily/ts-belt";
import { record } from "./fields";
import { httpsUrl } from "./https-url";

export const discoveryLinks = (value: unknown): TDiscoveryLinks | undefined => {
	const source = record(value);
	const links: TDiscoveryLinks = D.filter(
		{
			llmsTxt: httpsUrl(source.llmsTxt),
			llmsFullTxt: httpsUrl(source.llmsFullTxt),
			sitemap: httpsUrl(source.sitemap),
			robots: httpsUrl(source.robots),
		},
		G.isString,
	);
	return D.isEmpty(links) ? undefined : links;
};
