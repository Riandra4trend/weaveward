import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer/site-footer";
import { SiteHeader } from "@/components/site-header/site-header";
import { MAIN_CONTENT_ANCHOR } from "@/components/site-shell/main-content";
import { SiteShell } from "@/components/site-shell/site-shell";
import { sharedOpenGraph } from "@/content/metadata";
import { absoluteUrl, site } from "@/content/site";
import { siteAlternateTypes } from "@/lib/seo/alternates";
import { siteJsonLd } from "@/lib/seo/schema/site-graph";
import { siteVerification } from "@/lib/seo/verification";
import { APP_MESSAGE } from "@/messages";
import { LINK_RELATION } from "@/shared/http";
import { ROUTE } from "@/shared/routes";
import type { Metadata } from "next";
import localFont from "next/font/local";
import type { FC, ReactElement, ReactNode } from "react";
import "./globals.css";

const jakarta = localFont({
	src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
	weight: "200 800",
	style: "normal",
	display: "swap",
	variable: "--font-jakarta",
	adjustFontFallback: "Arial",
});

const OPEN_GRAPH_TYPE = { WEBSITE: "website" } as const;

const TWITTER_CARD = { SUMMARY_LARGE_IMAGE: "summary_large_image" } as const;

const NO_TOKEN = "";

const verification = siteVerification(
	process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? NO_TOKEN,
	process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? NO_TOKEN,
);

type TRootLayoutProps = {
	children: ReactNode;
};

export const metadata: Metadata = {
	metadataBase: new URL(site.url),
	title: {
		default: APP_MESSAGE.SITE_TITLE_DEFAULT,
		template: APP_MESSAGE.SITE_TITLE_TEMPLATE,
	},
	description: site.description,
	alternates: { types: siteAlternateTypes() },
	openGraph: { type: OPEN_GRAPH_TYPE.WEBSITE, ...sharedOpenGraph },
	twitter: { card: TWITTER_CARD.SUMMARY_LARGE_IMAGE },
	...(verification ? { verification } : {}),
};

const RootLayout: FC<TRootLayoutProps> = (props): ReactElement => (
	<html lang={site.locale} className={jakarta.variable}>
		<body>
			<link rel={LINK_RELATION.DESCRIBED_BY} href={absoluteUrl(ROUTE.LLMS)} />
			<a href={MAIN_CONTENT_ANCHOR} className="skip-link">
				{APP_MESSAGE.SKIP_TO_CONTENT}
			</a>
			<SiteShell header={<SiteHeader />} footer={<SiteFooter />}>
				{props.children}
			</SiteShell>
			<JsonLd data={siteJsonLd()} />
		</body>
	</html>
);

export default RootLayout;
