import "server-only";
import { site } from "@/content/site";
import { marketplaceEnvironment } from "../environment";

const TRAILING_SLASH = /\/+$/;

export const marketplaceSiteOrigin = (): string => {
	try {
		const configured = marketplaceEnvironment().env.NEXT_PUBLIC_SITE_URL;
		return (configured || site.url).replace(TRAILING_SLASH, "");
	} catch {
		return site.url.replace(TRAILING_SLASH, "");
	}
};
