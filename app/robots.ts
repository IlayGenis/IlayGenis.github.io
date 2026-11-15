import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/metadata";

// Every crawler is welcome, search engines and AI systems alike (decision 15/11/2026).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteOrigin}/sitemap.xml`,
  };
}
