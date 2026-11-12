// default open-next.config.ts file created by @opennextjs/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
	// Every page is prerendered at build time and nothing revalidates, so serve
	// pages from the build's static assets instead of rendering them per request.
	// This cache is read-only: if a page ever uses ISR/`revalidate`, switch to the
	// R2 cache instead. See https://opennext.js.org/cloudflare/caching
	incrementalCache: staticAssetsIncrementalCache,
	// Answer cached pages before loading the Next.js server
	enableCacheInterception: true,
});
