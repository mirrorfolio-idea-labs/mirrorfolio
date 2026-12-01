import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";

// Generated rather than a static public/robots.txt so the Sitemap line always
// follows siteUrl instead of drifting to another host.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
  };
}
