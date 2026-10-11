import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Company/content pages are rebuilt from repository files. No remote ISR cache
// is needed for this release. Add R2 + a tag cache when a live CMS is introduced.
export default defineCloudflareConfig();
