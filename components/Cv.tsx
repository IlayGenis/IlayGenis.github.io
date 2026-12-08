import { Fragment } from "react";
import { resume, homePath, casePath, cvFile } from "@/data/resume";
import { siteOrigin } from "@/lib/metadata";

// The printable CV. Every string comes from data/resume.ts: shared facts from
// the same fields as the site, CV-specific wording from `cv`.
// scripts/build-cv.mjs prints this route to a one-page PDF.
//
// One column, in reading order, on purpose: ATS parsers read a PDF in content
// order, and side-by-side columns interleave in their extracted text. The
// sheet uses the static fonts from app/cv/fonts.ts (`fontClassName`).
export function Cv({ fontClassName }: { fontClassName: string }) {
  const data = resume;
  const site = siteOrigin.replace(/^https?:\/\//, "");
  const shown = (href: string, label: string) =>
    href.startsWith("https://wa.me")
      ? label
      : href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return (
    <div className={`cv-screen ${fontClassName}`}>
      <nav className="cv-toolbar" aria-label={data.nav.label}>
        <a className="text-link" href={homePath}>
          {data.cv.back}
        </a>
        <a className="button" href={cvFile} download>
          {data.cv.download}
        </a>
      </nav>
      <main id="main" className="cv-sheet" tabIndex={-1}>
        <header className="cv-head">
          <h1>{data.name}</h1>
          <p className="cv-role">
            {data.title}
          </p>
          <p className="cv-note">
            {data.cv.available} · {data.cv.location}
          </p>
          <p className="cv-note">{data.cv.personal}</p>
          <ul className="cv-links">
            <li>
              <a href={`mailto:${data.contact.email}`}>{data.contact.email}</a>
            </li>
            {data.contact.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>
                  {shown(link.href, link.label)}
                </a>
              </li>
            ))}
            <li>
              <a href={`${siteOrigin}${homePath}`}>
                {site}
              </a>
            </li>
          </ul>
        </header>

        <p className="cv-summary">{data.cv.summary}</p>

        <section className="cv-section">
          <h2>{data.cv.labels.experience}</h2>
          <div className="cv-job">
            <h3>
              {data.title}
            </h3>
            <span className="cv-period">{data.experience.period}</span>
          </div>
          <p className="cv-job-title">
            {data.experience.company}, {data.experience.tagline}
          </p>
          <p>{data.cv.experience.intro}</p>
          <ul className="cv-items">
            {data.cv.experience.items.map((item) => (
              <li key={item.title}>
                <strong>{item.title}.</strong> {item.text}
              </li>
            ))}
          </ul>
          <div className="cv-ownership">
            <h3>{data.cv.experience.methodTitle}</h3>
            <p>{data.cv.experience.method}</p>
          </div>
        </section>

        <section className="cv-section">
          <h2>{data.cv.labels.tools}</h2>
          <p className="cv-skills">
            {data.cv.skills.map((item, index) => (
              <Fragment key={item}>
                {index > 0 && " · "}
                <span>{item}</span>
              </Fragment>
            ))}
          </p>
        </section>

        <section className="cv-section">
          <h2>{data.cv.labels.work}</h2>
          <ul className="cv-work">
            {data.projects.map((project) => {
              const { title, summary } = data.cv.work[project.slug];
              const href = `${siteOrigin}${casePath(project.slug)}`;
              return (
                <li key={project.slug}>
                  <h3>
                    <span className="cv-number" aria-hidden="true">
                      {project.number}
                    </span>
                    <a href={href}>{title}</a>
                  </h3>
                  <p>
                    {summary}{" "}
                    <a
                      className="cv-more"
                      href={href}
                      aria-label={`${data.cv.caseLink}: ${title}`}
                    >
                      {data.cv.caseLink}
                    </a>
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="cv-section">
          <h2>{data.cv.labels.background}</h2>
          <ul className="cv-items cv-background">
            {data.cv.education.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span className="cv-detail">{item.detail.replace(/\n/g, " · ")}</span>
                {item.text}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
