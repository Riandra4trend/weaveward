import { sharedOpenGraph } from "@/content/metadata";
import { canonicalAlternates } from "@/lib/seo/alternates";
import { SCHEMA_TYPE, type TSchemaNode } from "@/lib/seo/schema/constants";
import { pageJsonLd } from "@/lib/seo/schema/web-page";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import type { Metadata } from "next";

const LICENSES = MARKETPLACE_MESSAGE.LICENSES;

const OPEN_GRAPH_TYPE = "website";

export const licensesMetadata: Metadata = {
	title: LICENSES.META_TITLE,
	description: LICENSES.META_DESCRIPTION,
	alternates: canonicalAlternates(MARKETPLACE_PATH.LICENSES),
	openGraph: {
		type: OPEN_GRAPH_TYPE,
		...sharedOpenGraph,
		title: LICENSES.SHARE_TITLE,
		description: LICENSES.META_DESCRIPTION,
		url: MARKETPLACE_PATH.LICENSES,
	},
};

export const licensesJsonLd = (): TSchemaNode =>
	pageJsonLd({
		type: SCHEMA_TYPE.WEB_PAGE,
		path: MARKETPLACE_PATH.LICENSES,
		name: LICENSES.META_TITLE,
		description: LICENSES.META_DESCRIPTION,
		breadcrumb: true,
	});
