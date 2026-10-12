import type { Metadata } from "next";
import { site } from "./site";

export const defaultTitle = "Weaveward: Software and AI for the way you work";

// Next.js replaces nested Open Graph metadata rather than merging it. Share
// these fields explicitly so detail pages keep the brand image as a fallback.
export const sharedOpenGraph = {
  siteName: site.name,
  locale: "en_ID",
  images: [{ url: "/brand/social.png", width: 1200, height: 630, alt: "Weaveward: Software and AI built around your business" }],
} satisfies NonNullable<Metadata["openGraph"]>;
