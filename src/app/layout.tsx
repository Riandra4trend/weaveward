import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import { sharedOpenGraph } from "@/content/metadata";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StructuredData } from "@/components/site-ui";
import SiteShell from "@/components/site-shell";
import "./globals.css";

const jakarta = localFont({ src: [
  { path: "./fonts/plus-jakarta-sans-latin-400-normal.woff", weight: "400", style: "normal" },
  { path: "./fonts/plus-jakarta-sans-latin-600-normal.woff", weight: "600", style: "normal" },
  { path: "./fonts/plus-jakarta-sans-latin-700-normal.woff", weight: "700", style: "normal" },
], variable: "--font-jakarta", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url), title: { default: "Weaveward — Software & AI for the way you work", template: "%s | Weaveward" }, description: site.description,
  openGraph: { type: "website", ...sharedOpenGraph }, twitter: { card: "summary_large_image" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={jakarta.variable}><body><a href="#main-content" className="skip-link">Skip to content</a><SiteShell header={<SiteHeader />} footer={<SiteFooter />}>{children}</SiteShell><StructuredData data={{ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, description: site.description, logo: `${site.url}/brand/mark.svg` }} /></body></html>;
}
