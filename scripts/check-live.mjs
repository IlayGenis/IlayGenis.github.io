// check-live.mjs — checks the deployed site over the network. Run by hand
// after a deploy: `npm run check:live`. Not part of the build, so nothing
// here can block a deploy.
//
// Fails (exit 1) when the site itself is wrong: a page or file that does not
// return 200 with the expected Content-Type, or a live llms.txt that differs
// from the one just built in out/ (often just "not deployed yet").
// Only warns when an external profile (LinkedIn, GitHub) cannot be reached:
// those services block or rate-limit scripts, and a hiccup there says nothing
// about the site.
import { existsSync, readFileSync } from "node:fs";

const origin = readFileSync("lib/metadata.ts", "utf8").match(/siteOrigin\s*=\s*"([^"]+)"/)?.[1];
if (!origin) {
  console.error("check-live: siteOrigin not found in lib/metadata.ts");
  process.exit(1);
}

const errors = [];
const warnings = [];
const get = async (url) => {
  const response = await fetch(url, {
    redirect: "follow",
    headers: { "user-agent": "check-live (portfolio deploy check)" },
    signal: AbortSignal.timeout(15000),
  });
  return { status: response.status, type: response.headers.get("content-type") ?? "", body: await response.text() };
};

async function expect(path, typePattern) {
  const url = `${origin}${path}`;
  try {
    const r = await get(url);
    const ok = r.status === 200 && typePattern.test(r.type);
    (ok ? console.log : (m) => errors.push(m))(`${ok ? "ok  " : "FAIL"} ${r.status} ${r.type.padEnd(28)} ${url}`);
    return r;
  } catch (error) {
    errors.push(`FAIL ${url}: ${error.message}`);
    return null;
  }
}

await expect("/robots.txt", /^text\/plain/);
const sitemap = await expect("/sitemap.xml", /xml/);
const llms = await expect("/llms.txt", /^text\/plain; charset=utf-8/i);
await expect("/cv/ilay-genis-cv.pdf", /^application\/pdf/);

const pages = sitemap ? [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]) : [];
for (const url of pages) await expect(new URL(url).pathname, /^text\/html; charset=utf-8/i);

if (llms && existsSync("out/llms.txt") && llms.body !== readFileSync("out/llms.txt", "utf8")) {
  errors.push("FAIL live /llms.txt differs from out/llms.txt (not deployed yet, or a stale build)");
}

// External profiles: warnings only.
const home = pages.length ? await get(`${origin}/`).catch(() => null) : null;
const ld = home?.body.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
const sameAs = ld ? (JSON.parse(ld)["@graph"].find((n) => n["@type"] === "Person")?.sameAs ?? []) : [];
for (const url of sameAs) {
  try {
    const r = await get(url);
    if (r.status >= 400) warnings.push(`warn ${r.status} ${url} (external; often blocks scripts)`);
    else console.log(`ok   ${r.status} ${url}`);
  } catch (error) {
    warnings.push(`warn ${url}: ${error.message} (external)`);
  }
}

for (const w of warnings) console.warn(w);
for (const e of errors) console.error(e);
console.log(`check-live: ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
