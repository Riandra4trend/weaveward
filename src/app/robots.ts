import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/content/site";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: ["/", "/api/cms-media/"], disallow: ["/admin", "/api/", "/contact/thank-you"] }, sitemap: absoluteUrl("/sitemap.xml") }; }
