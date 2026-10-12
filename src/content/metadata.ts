import type { Metadata } from "next";
import { site } from "./site";

const SOCIAL_IMAGE = {
	url: "/brand/social.png",
	width: 1200,
	height: 630,
	alt: "Weaveward: Software and AI built around your business",
} as const;

const OPEN_GRAPH_LOCALE = "en_ID";

export const sharedOpenGraph = {
	siteName: site.name,
	locale: OPEN_GRAPH_LOCALE,
	images: [SOCIAL_IMAGE],
} satisfies NonNullable<Metadata["openGraph"]>;
