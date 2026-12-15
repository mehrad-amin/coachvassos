// OpenNext Cloudflare configuration (infrastructure config only; application remains JavaScript/JSX).
// See https://opennext.js.org/cloudflare/get-started
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({
  // Optional: enable R2 incremental caching if ISR/on-demand revalidation is added later.
  // See https://opennext.js.org/cloudflare/caching
});
