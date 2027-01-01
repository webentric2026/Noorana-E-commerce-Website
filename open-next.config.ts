import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Default OpenNext Cloudflare config: prerendered pages are served
// from the static-assets incremental cache (read-only), which suits
// this catalogue (no ISR revalidation is used anywhere in the app).
// If ISR/revalidation is ever introduced, switch the incremental
// cache to R2/KV here and add the matching binding in wrangler.jsonc.
export default defineCloudflareConfig();
