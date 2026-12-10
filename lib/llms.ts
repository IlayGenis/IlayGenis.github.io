import { resume, homePath, cvPath, cvFile, casePath } from "@/data/resume";
import { siteOrigin, caseTitle } from "@/lib/metadata";

// /llms.txt, following the llmstxt.org proposal (v2.1): an H1, a blockquote
// summary, a few lines of detail, then H2 sections of links. It is a map to
// the site's own HTML pages, not a copy of them, and is built at build time
// from data/resume.ts.
//
// Only the fields named below go in. No email or phone number (decision
// 10/12/2026): the file points to the contact section instead. No Markdown
// copies of pages and no llms-full.txt; see CONTENT-TRUTH.md §22.

const data = resume;
const url = (path: string) => `${siteOrigin}${path}`;
const link = (label: string, href: string, note?: string) =>
  `- [${label}](${href})${note ? `: ${note}` : ""}`;

// Profiles only; the WhatsApp entry is a contact channel with a phone number.
const profiles = data.contact.links.filter((item) =>
  /linkedin\.com|github\.com/.test(item.href),
);

export function llmsText(): string {
  const { experience, cv, hero, work } = data;
  return [
    `# ${data.name}`,
    "",
    `> ${data.summary}`,
    "",
    `${data.title}. ${experience.company}, ${experience.tagline}, ${experience.period}.`,
    "",
    hero.about.location,
    hero.about.personal,
    "",
    `${cv.labels.tools}: ${cv.skills.join(", ")}.`,
    "",
    work.confidentiality,
    "",
    "## Profile",
    "",
    link(`${data.name} — ${data.title}`, url(homePath), hero.intro[0]),
    link(cv.title, url(cvPath), cv.summary),
    link(`${cv.title} (PDF)`, url(cvFile)),
    link(data.nav.contact, url(`${homePath}#contact`)),
    "",
    "## Case studies",
    "",
    ...data.projects.map((project) =>
      link(caseTitle(project), url(casePath(project.slug)), project.summary),
    ),
    "",
    "## Profiles",
    "",
    ...profiles.map((item) => link(item.label, item.href)),
    "",
  ].join("\n");
}
