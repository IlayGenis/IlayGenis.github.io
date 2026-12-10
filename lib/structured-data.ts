import { resume, homePath, cvPath, casePath, ogFile } from "@/data/resume";
import { siteOrigin, caseTitle } from "@/lib/metadata";
import type { CaseStudy } from "@/lib/types";

// schema.org JSON-LD for every page, built only from data/resume.ts. Each page
// carries the full Person and WebSite nodes under the same @id, so crawlers that
// read one page at a time still see one consistent entity.
// Deliberately absent (decision 15/11/2026): worksFor, address, email, phone,
// and dates, which have no approved public value.

type Node = Record<string, unknown>;

const data = resume;
const url = (path: string) => `${siteOrigin}${path}`;

const personId = url("/#person");

// The degree's institution, from the CV education entry ("BA in …"), whose
// detail line reads "<institution> · <years>". scripts/check-discovery.mjs
// fails the build if this stops resolving to a name.
const university = data.cv.education
  .find((item) => item.title.startsWith("BA "))
  ?.detail.split(" · ")[0]
  .trim();
const websiteId = url("/#website");

const person: Node = {
  "@type": "Person",
  "@id": personId,
  name: data.name,
  jobTitle: data.title,
  description: data.summary,
  url: url(homePath),
  image: url("/portrait.jpg"),
  // Profiles only; the WhatsApp link is a contact channel, not an identity.
  sameAs: data.contact.links
    .map((link) => link.href)
    .filter((href) => /linkedin\.com|github\.com/.test(href)),
  // hero.about.personal: "Native Hebrew, fluent English."
  knowsLanguage: ["Hebrew", "English"],
  // The site's focus areas, then the CV's skills list, as written there: no
  // proficiency levels (decision 10/12/2026).
  knowsAbout: [...new Set([...data.hero.focus, ...data.cv.skills])],
  ...(university && {
    alumniOf: { "@type": "CollegeOrUniversity", name: university },
  }),
};

const website: Node = {
  "@type": "WebSite",
  "@id": websiteId,
  url: url(homePath),
  name: data.name,
  description: data.summary,
  inLanguage: "en",
  publisher: { "@id": personId },
};

function graph(...nodes: Node[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [...nodes, person, website],
  };
}

function breadcrumbs(pageUrl: string, items: { name: string; url: string }[]): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

const home = { name: data.name, url: url(homePath) };

export function homeJsonLd() {
  const pageUrl = url(homePath);
  return graph({
    "@type": "ProfilePage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: `${data.name} — ${data.title}`,
    description: data.summary,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
    primaryImageOfPage: url(ogFile("home")),
  });
}

export function cvJsonLd() {
  const pageUrl = url(cvPath);
  return graph(
    {
      "@type": "ProfilePage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${data.name} — ${data.cv.title}`,
      description: data.cv.summary,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    breadcrumbs(pageUrl, [home, { name: data.cv.title, url: pageUrl }]),
  );
}

export function caseJsonLd(project: CaseStudy) {
  const pageUrl = url(casePath(project.slug));
  const headline = caseTitle(project);
  return graph(
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      headline,
      // The visible H1.
      alternativeHeadline: project.title,
      description: project.summary,
      image: url(ogFile(project.slug)),
      inLanguage: "en",
      author: { "@id": personId },
      publisher: { "@id": personId },
      isPartOf: { "@id": websiteId },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    breadcrumbs(pageUrl, [home, { name: headline, url: pageUrl }]),
  );
}
