import type { MetadataRoute } from "next";
import { CONTENT_APPROVED, SITE } from "@/data/site";
import { activeVehicles, vehicleHref } from "@/data/vehicles";

/** Empty until CONTENT_APPROVED is true; vehicle pages also need `verified: true`. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!CONTENT_APPROVED) return [];
  return [
    { url: SITE.url, priority: 1 },
    ...activeVehicles.filter((v) => v.verified).map((v) => ({ url: `${SITE.url}${vehicleHref(v)}`, priority: 0.7 })),
  ];
}
