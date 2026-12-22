import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

/** Crawling stays allowed so search engines can see the noindex tag while content is unapproved. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE.url}/sitemap.xml` };
}
