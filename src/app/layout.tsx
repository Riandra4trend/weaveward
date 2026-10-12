import type { Metadata } from "next";
import localFont from "next/font/local";
import { absoluteUrl, site } from "@/content/site";
import { defaultTitle, sharedOpenGraph } from "@/content/metadata";
import { services } from "@/content/services";
import { techStack } from "@/content/tech-stack";
import { organizationId, websiteId } from "@/lib/structured-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StructuredData } from "@/components/site-ui";
import SiteShell from "@/components/site-shell";
import "./globals.css";

const jakarta = localFont({ src: [
  { path: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2", weight: "200 800", style: "normal" },
], variable: "--font-jakarta", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url), title: { default: defaultTitle, template: "%s | Weaveward" }, description: site.description,
  openGraph: { type: "website", ...sharedOpenGraph }, twitter: { card: "summary_large_image" },
};
const home = absoluteUrl("/");
const logo = absoluteUrl("/brand/logo-512.png");
const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": organizationId, name: site.name, legalName: site.legalName, url: home, description: site.description, slogan: site.tagline, email: site.email,
      logo: { "@type": "ImageObject", "@id": `${home}#logo`, url: logo, contentUrl: logo, width: 512, height: 512, caption: site.name },
      contactPoint: site.emails.map((email) => ({ "@type": "ContactPoint", contactType: email.contactType, email: email.address })),
      areaServed: { "@type": "Country", name: "Indonesia" },
      knowsAbout: [...services.map((service) => service.name), ...techStack.flatMap((group) => group.items.map((tech) => tech.name))],
    },
    { "@type": "WebSite", "@id": websiteId, name: site.name, url: home, description: site.description, inLanguage: site.locale, publisher: { "@id": organizationId } },
  ],
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={jakarta.variable}><body><a href="#main-content" className="skip-link">Skip to content</a><SiteShell header={<SiteHeader />} footer={<SiteFooter />}>{children}</SiteShell><StructuredData data={organizationSchema} /></body></html>;
}
