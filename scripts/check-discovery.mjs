// check-discovery.mjs — offline checks on the static export for discovery and
// machine readability. Runs as the last `postbuild` step, so a failure here
// fails `npm run build` locally and in CI.
//
// Deterministic only: it reads out/ and nothing on the network. Live checks
// (status codes, Content-Type on Pages, external profiles) are in
// scripts/check-live.mjs, run by hand after a deploy, and never block one.
//
// Fails on: a missing file, a page missing from the sitemap (or a sitemap URL
// with no page), a wrong or duplicate canonical, invalid or inconsistent
// JSON-LD, a broken internal link in llms.txt, llms.txt out of sync with the
// site, and private details in the generated files.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const outDir = path.resolve("out");
const errors = [];
const fail = (message) => errors.push(message);

const originMatch = readFileSync("lib/metadata.ts", "utf8").match(
  /siteOrigin\s*=\s*"([^"]+)"/,
);
if (!originMatch) {
  console.error("check-discovery: siteOrigin not found in lib/metadata.ts");
  process.exit(1);
}
const origin = originMatch[1];

// ---------- helpers ----------
const decoder = new TextDecoder("utf-8", { fatal: true });
function readText(rel) {
  const file = path.join(outDir, rel);
  if (!existsSync(file)) {
    fail(`missing file: out/${rel}`);
    return null;
  }
  const bytes = readFileSync(file);
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    fail(`out/${rel} starts with a UTF-8 BOM`);
  }
  try {
    return decoder.decode(bytes);
  } catch {
    fail(`out/${rel} is not valid UTF-8`);
    return null;
  }
}
const decodeEntities = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`));
  return m ? decodeEntities(m[1]) : null;
};
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, "g")) ?? [];

// A URL on this site → the file in out/ that serves it, or null.
function fileFor(urlString) {
  const u = new URL(urlString);
  if (u.origin !== origin) return null;
  let rel = decodeURIComponent(u.pathname);
  if (rel.endsWith("/")) rel += "index.html";
  const file = path.join(outDir, rel);
  return existsSync(file) && statSync(file).isFile() ? file : null;
}
// Entities decoded, every run of whitespace (incl. no-break spaces) one space.
const normalize = (s) => decodeEntities(s).replace(/[\s ]+/g, " ").trim();
const idsIn = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

// ---------- the pages in the export ----------
// Every index.html except the error pages is a public page.
function findPages(dir, rel = "") {
  const pages = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (["_next", "404", "_not-found"].includes(entry.name)) continue;
      pages.push(...findPages(path.join(dir, entry.name), `${rel}${entry.name}/`));
    } else if (entry.name === "index.html") {
      pages.push(`/${rel}`);
    }
  }
  return pages;
}
if (!existsSync(outDir)) {
  console.error("check-discovery: out/ not found; run `next build` first");
  process.exit(1);
}
const pages = findPages(outDir).sort();
const pageUrls = new Set(pages.map((p) => `${origin}${p}`));
if (!pages.includes("/") || !pages.includes("/cv/") || !pages.some((p) => p.startsWith("/work/"))) {
  fail(`expected home, /cv/ and case pages; found ${pages.join(", ")}`);
}

// ---------- robots.txt ----------
const robots = readText("robots.txt");
if (robots !== null) {
  if (!/^User-Agent:\s*\*\s*$/im.test(robots)) fail("robots.txt: no `User-Agent: *` group");
  if (!/^Allow:\s*\/\s*$/im.test(robots)) fail("robots.txt: no `Allow: /`");
  if (/^Disallow:\s*\S/im.test(robots)) fail("robots.txt: has a Disallow rule");
  if (!robots.includes(`Sitemap: ${origin}/sitemap.xml`)) {
    fail(`robots.txt: no \`Sitemap: ${origin}/sitemap.xml\``);
  }
}

// ---------- sitemap.xml ----------
const sitemap = readText("sitemap.xml");
if (sitemap !== null) {
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decodeEntities(m[1]));
  const locSet = new Set(locs);
  if (locs.length !== locSet.size) fail("sitemap.xml: duplicate URLs");
  for (const u of pageUrls) if (!locSet.has(u)) fail(`sitemap.xml: missing ${u}`);
  for (const u of locSet) if (!pageUrls.has(u)) fail(`sitemap.xml: ${u} has no page in out/`);
}

// ---------- each HTML page ----------
const FORBIDDEN_KEYS = ["email", "telephone", "address", "worksFor", "birthDate"];
let personJson = null;
let person = null;
const htmlByPath = new Map();

function walkJson(value, visit, key = "") {
  visit(key, value);
  if (Array.isArray(value)) value.forEach((v) => walkJson(v, visit, key));
  else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) walkJson(v, visit, k);
  }
}

for (const page of pages) {
  const rel = `${page.slice(1)}index.html`;
  const html = readText(rel);
  if (html === null) continue;
  htmlByPath.set(page, html);
  const pageUrl = `${origin}${page}`;
  const head = html.slice(0, html.indexOf("</head>"));
  const where = `${page}:`;

  if (!/<html[^>]*\slang="en"/.test(html)) fail(`${where} <html> has no lang="en"`);
  const h1s = tags(html, "h1").length;
  if (h1s !== 1) fail(`${where} ${h1s} <h1> elements, expected 1`);

  const canonicals = tags(head, "link").filter((t) => attr(t, "rel") === "canonical");
  if (canonicals.length !== 1) fail(`${where} ${canonicals.length} canonical links, expected 1`);
  else if (attr(canonicals[0], "href") !== pageUrl) {
    fail(`${where} canonical is ${attr(canonicals[0], "href")}, expected ${pageUrl}`);
  }
  const ogUrl = tags(head, "meta").find((t) => attr(t, "property") === "og:url");
  if (!ogUrl || attr(ogUrl, "content") !== pageUrl) fail(`${where} og:url is not ${pageUrl}`);
  const description = tags(head, "meta").find((t) => attr(t, "name") === "description");
  if (!description || !attr(description, "content")) fail(`${where} no meta description`);

  const describedby = tags(head, "link").filter((t) => attr(t, "rel") === "describedby");
  if (describedby.length !== 1 || attr(describedby[0], "href") !== "/llms.txt") {
    fail(`${where} expected one <link rel="describedby" href="/llms.txt"> in <head>`);
  }

  // JSON-LD: one script, valid JSON, one consistent Person on every page.
  const scripts = [
    ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ].map((m) => m[1]);
  if (scripts.length !== 1) {
    fail(`${where} ${scripts.length} JSON-LD scripts, expected 1`);
    continue;
  }
  let ld;
  try {
    ld = JSON.parse(scripts[0]);
  } catch (error) {
    fail(`${where} JSON-LD does not parse: ${error.message}`);
    continue;
  }
  if (ld["@context"] !== "https://schema.org" || !Array.isArray(ld["@graph"])) {
    fail(`${where} JSON-LD is not a schema.org @graph`);
    continue;
  }
  const graph = ld["@graph"];
  const pagePerson = graph.find((n) => n["@type"] === "Person");
  if (!pagePerson) {
    fail(`${where} JSON-LD has no Person`);
    continue;
  }
  const serialized = JSON.stringify(pagePerson);
  if (personJson === null) {
    personJson = serialized;
    person = pagePerson;
  } else if (serialized !== personJson) {
    fail(`${where} the Person node differs from the one on ${pages[0]}`);
  }
  const main = graph.find((n) => ["ProfilePage", "Article"].includes(n["@type"]));
  if (!main) fail(`${where} JSON-LD has no ProfilePage or Article`);
  else if (main.url !== pageUrl) fail(`${where} JSON-LD page url is ${main.url}, expected ${pageUrl}`);
  if (page.startsWith("/work/") && main?.["@type"] !== "Article") {
    fail(`${where} a case page should carry an Article`);
  }

  walkJson(ld, (key, value) => {
    if (FORBIDDEN_KEYS.includes(key)) fail(`${where} JSON-LD has a "${key}" property`);
    if (typeof value === "string" && value.startsWith(origin) && ["url", "item", "image", "@id", "mainEntityOfPage", "primaryImageOfPage"].includes(key)) {
      if (!fileFor(value.split("#")[0])) fail(`${where} JSON-LD ${key} ${value} has no file in out/`);
    }
  });
}

// ---------- the Person node ----------
const ALLOWED_PROFILES = /^https:\/\/(www\.)?(linkedin\.com\/in\/|github\.com\/)[^/?#]+\/?$/;
let profiles = [];
if (person) {
  if (person["@id"] !== `${origin}/#person`) fail(`Person @id is ${person["@id"]}`);
  for (const key of ["name", "jobTitle", "description", "url"]) {
    if (typeof person[key] !== "string" || !person[key]) fail(`Person has no ${key}`);
  }
  profiles = Array.isArray(person.sameAs) ? person.sameAs : [];
  if (!profiles.some((u) => u.includes("linkedin.com")) || !profiles.some((u) => u.includes("github.com"))) {
    fail("Person sameAs must list the LinkedIn and GitHub profiles");
  }
  for (const u of profiles) if (!ALLOWED_PROFILES.test(u)) fail(`Person sameAs has an unexpected URL: ${u}`);
  const knows = person.knowsAbout;
  if (!Array.isArray(knows) || knows.length < 4 || knows.some((k) => typeof k !== "string" || !k)) {
    fail("Person knowsAbout must be a list of skill names");
  } else if (new Set(knows).size !== knows.length) {
    fail("Person knowsAbout has duplicates");
  }
  // alumniOf must name an institution that the CV itself shows.
  const school = person.alumniOf?.name;
  const cvHtml = htmlByPath.get("/cv/") ?? "";
  if (person.alumniOf?.["@type"] !== "CollegeOrUniversity" || !school) {
    fail("Person alumniOf must be a CollegeOrUniversity with a name");
  } else if (!decodeEntities(cvHtml).includes(school)) {
    fail(`Person alumniOf "${school}" does not appear on /cv/`);
  }
}

// ---------- llms.txt ----------
const llms = readText("llms.txt");
if (llms !== null) {
  const lines = llms.split("\n");
  if (person && lines[0] !== `# ${person.name}`) fail(`llms.txt: first line is not "# ${person?.name}"`);
  if (lines.filter((l) => /^# /.test(l)).length !== 1) fail("llms.txt: expected exactly one H1");
  if (!lines.some((l) => /^## /.test(l))) fail("llms.txt: no H2 sections");

  // The blockquote is the site summary: the home page's meta description.
  const quote = lines.find((l) => l.startsWith("> "))?.slice(2);
  const homeHead = htmlByPath.get("/") ?? "";
  const homeDescription = attr(
    tags(homeHead, "meta").find((t) => attr(t, "name") === "description") ?? "",
    "content",
  );
  if (!quote) fail("llms.txt: no blockquote summary");
  else if (quote !== homeDescription) fail("llms.txt: summary differs from the home page description");

  const links = [...llms.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map((m) => ({ label: m[1], href: m[2] }));
  const linked = new Set();
  for (const { label, href } of links) {
    let u;
    try {
      u = new URL(href);
    } catch {
      fail(`llms.txt: "${label}" has a relative or invalid URL: ${href}`);
      continue;
    }
    if (u.origin === origin) {
      const file = fileFor(`${u.origin}${u.pathname}`);
      if (!file) fail(`llms.txt: "${label}" → ${href} has no file in out/`);
      else if (u.hash && !idsIn(readFileSync(file, "utf8")).has(u.hash.slice(1))) {
        fail(`llms.txt: "${label}" → ${href}: no element with that id`);
      }
      linked.add(`${u.origin}${u.pathname}`);
    } else if (!profiles.includes(href)) {
      fail(`llms.txt: external link ${href} is not one of the Person sameAs profiles`);
    }
  }
  for (const u of pageUrls) if (!linked.has(u)) fail(`llms.txt: no link to ${u}`);

  // Each case page's link sits next to its own description.
  for (const page of pages.filter((p) => p.startsWith("/work/"))) {
    const html = htmlByPath.get(page) ?? "";
    const caseDescription = attr(
      tags(html.slice(0, html.indexOf("</head>")), "meta").find((t) => attr(t, "name") === "description") ?? "",
      "content",
    );
    if (caseDescription && !llms.includes(`](${origin}${page}): ${caseDescription}`)) {
      fail(`llms.txt: the entry for ${page} does not carry its page description`);
    }
  }

  // Every field, not just the summaries. Each line of llms.txt is checked
  // against the public pages as built (visible text, <title>, meta
  // descriptions), and as strictly as its source allows:
  // - a field copied whole (link notes, location, languages, the anonymity
  //   note, the home and CV labels) must appear whole;
  // - a case study's label must equal the name in that page's <title>;
  // - the skills must be exactly the CV's skills list, in order;
  // - only the role line, joined from title, company, tagline and period,
  //   is split at its joins, and each part looked up on its own.
  const pageText = (html) => {
    const head = html.slice(0, html.indexOf("</head>"));
    const title = head.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
    const metas = tags(head, "meta")
      .filter((t) => attr(t, "name") === "description")
      .map((t) => attr(t, "content"));
    const body = html
      .slice(html.indexOf("</head>"))
      .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ")
      .replace(/<[^>]+>/g, "");
    return [title, ...metas, body].join(" \n ");
  };
  const corpus = normalize([...htmlByPath.values()].map(pageText).join(" \n "));
  const onSite = (text, raw) => {
    const piece = normalize(text);
    if (piece && !corpus.includes(piece)) {
      fail(`llms.txt: "${piece.slice(0, 70)}" does not appear on the site (line: ${raw.slice(0, 50)}…)`);
    }
  };
  const caseNames = new Map(
    pages
      .filter((p) => p.startsWith("/work/"))
      .map((p) => [
        `${origin}${p}`,
        normalize(htmlByPath.get(p)?.match(/<title>([^<]*?) — Case Study/)?.[1] ?? ""),
      ]),
  );
  const cvSkills = [
    ...(htmlByPath.get("/cv/")?.match(/<p class="cv-skills">([\s\S]*?)<\/p>/)?.[1] ?? "").matchAll(
      /<span>([^<]+)<\/span>/g,
    ),
  ].map((m) => normalize(m[1]));
  if (!cvSkills.length) fail("/cv/: no skills list found to compare llms.txt with");

  const quoteIndex = lines.findIndex((l) => l.startsWith("> "));
  const roleIndex = lines.findIndex((l, i) => i > quoteIndex && l.trim());
  let skillsChecked = false;
  lines.forEach((raw, index) => {
    if (!raw.trim() || /^#{1,2} /.test(raw) || index === quoteIndex) return;
    const item = raw.match(/^- \[([^\]]+)\]\(([^)]+)\)(?::\s*(.*))?$/);
    if (item) {
      const [, label, href, note] = item;
      if (caseNames.has(href)) {
        if (normalize(label) !== caseNames.get(href)) {
          fail(`llms.txt: label "${label}" differs from the page name "${caseNames.get(href)}"`);
        }
      } else if (/linkedin\.com|github\.com/.test(href)) {
        // Checked against sameAs above; the label is the network's name.
      } else {
        // A link to the PDF is labelled "<CV title> (PDF)"; the suffix names the format.
        onSite(href.endsWith(".pdf") ? label.replace(/\s*\(PDF\)$/, "") : label, raw);
      }
      if (note) onSite(note, raw);
      return;
    }
    const skills = raw.match(/^[^:]+: (.+)\.$/);
    if (skills && skills[1].includes(", ") && !skillsChecked) {
      skillsChecked = true;
      onSite(raw.slice(0, raw.indexOf(":")), raw);
      const listed = skills[1].split(", ").map(normalize);
      if (listed.join("|") !== cvSkills.join("|")) {
        fail(`llms.txt: skills differ from the CV (${listed.join(", ")} vs ${cvSkills.join(", ")})`);
      }
      return;
    }
    if (index === roleIndex) {
      for (const part of raw.replace(/\.$/, "").split(/\.\s+|,\s+/)) onSite(part, raw);
      return;
    }
    onSite(raw, raw);
  });
  if (!skillsChecked) fail("llms.txt: no skills line");

  // No direct contact details: the file points to the contact section.
  if (/[\w.+-]+@[\w-]+\.[\w.]+/.test(llms)) fail("llms.txt: contains an email address");
  if (/\+?\d[\d\s().-]{7,}\d/.test(llms.replace(/\b(19|20)\d{2}\s*[–-]\s*(19|20)?\d{2}\b/g, ""))) {
    fail("llms.txt: contains what looks like a phone number");
  }
  if (/wa\.me\//i.test(llms)) fail("llms.txt: contains a WhatsApp link");
}

// ---------- private details in any generated text file ----------
// Local-only documents and machine paths must never reach the export.
const PRIVATE = [/CONTENT-TRUTH/, /PORTFOLIO-AUDIT/, /CLAUDE\.md/, /AGENTS\.md/, /\/Users\//, /localhost/, /127\.0\.0\.1/];
function scanTextFiles(dir, rel = "") {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const childRel = `${rel}${entry.name}`;
    if (entry.isDirectory()) {
      if (entry.name !== "_next") scanTextFiles(path.join(dir, entry.name), `${childRel}/`);
    } else if (/\.(html|txt|xml|json)$/.test(entry.name)) {
      const text = readFileSync(path.join(dir, entry.name), "utf8");
      for (const pattern of PRIVATE) {
        if (pattern.test(text)) fail(`out/${childRel} contains ${pattern}`);
      }
    }
  }
}
scanTextFiles(outDir);

// ---------- result ----------
if (errors.length) {
  for (const message of errors) console.error(`check-discovery: ${message}`);
  console.error(`check-discovery: ${errors.length} problem${errors.length === 1 ? "" : "s"}`);
  process.exit(1);
}
console.log(
  `check-discovery: OK — ${pages.length} pages in sitemap with canonical and JSON-LD; llms.txt in sync (${llms?.split("\n").length} lines)`,
);
