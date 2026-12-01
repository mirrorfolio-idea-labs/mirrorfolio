/**
 * Canonical origin for the site. Used for metadataBase, canonical links,
 * robots.txt, sitemap entries and JSON-LD. Override per environment with
 * NEXT_PUBLIC_SITE_URL (inlined at build time — redeploy after changing it).
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mirrorfolio.com";
