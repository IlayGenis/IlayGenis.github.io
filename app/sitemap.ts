import type { MetadataRoute } from "next";
import { resume, homePath, cvPath, casePath } from "@/data/resume";
import { siteOrigin } from "@/lib/metadata";

// The indexable HTML pages only: the /he/ forwarding pages and the CV PDF stay
// out. No lastModified: a build date would claim every page changed on deploy.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    homePath,
    cvPath,
    ...resume.projects.map(({ slug }) => casePath(slug)),
  ].map((path) => ({ url: `${siteOrigin}${path}` }));
}
