import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

if (process.env.USE_CLOUDFLARE_BINDINGS === "1") {
  initOpenNextCloudflareForDev();
}

const production = process.env.NODE_ENV === "production";
// Static Next.js pages need their inline hydration scripts. Nonce-based CSP
// would force request-time rendering; use this baseline alongside sanitised MD.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com${production ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' https://challenges.cloudflare.com${production ? "" : " ws: wss:"}`,
  "frame-src https://challenges.cloudflare.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  /* config options here */
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ...(production ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }] : []),
      ],
    }];
  },
  // Imported repository content pre-renders normally. Keep Cache Components /
  // Partial Prefetching disabled: this runtime can hang in Cloudflare workerd.
  // https://github.com/vercel/next.js/issues/94880
  turbopack: {
    rules: {
      // Process the Tailwind entry only. Rewriting *.module.css to *.css
      // removes its scoped class exports and breaks page-specific layouts.
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
