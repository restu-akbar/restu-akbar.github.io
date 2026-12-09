import React from "react";
import "./Resume.css";
import { useContent } from "../../content/ContentContext";

const HIGHLIGHTS = 3;

const Resume = () => {
  const { experience } = useContent();
  const sorted = [...experience].sort((a, b) => b.id - a.id);
  const work = sorted.filter((e) => e.kind !== "education");
  const education = sorted.filter((e) => e.kind === "education");

  return (
    <section className="resume container section" id="experience">
      <span className="section__eyebrow">06 / Experience</span>
      <h2 className="section__title">Where I&apos;ve worked.</h2>
      <p className="section__intro">
        Roles where I built the features and also ran what they depend on.
      </p>

      <ol className="jobs">
        {work.map(({ id, company, yearsActive, title, information, link }, idx) => {
          const top = information.slice(0, HIGHLIGHTS);
          const rest = information.slice(HIGHLIGHTS);
          return (
            <li className="job" key={id}>
              <p className="job__years mono">
                {yearsActive}
                {idx === 0 && /present|kini/i.test(yearsActive) && <span className="badge">current</span>}
              </p>
              <div className="job__main">
                <h3 className="job__title">
                  {title}
                  <span className="job__at">
                    {" · "}
                    {link ? <a className="text-link" href={link} target="_blank" rel="noreferrer">{company}</a> : company}
                  </span>
                </h3>
                <ul className="job__list">
                  {top.map((info) => <li key={info}>{info}</li>)}
                </ul>
                {rest.length > 0 && (
                  <details className="job__more">
                    <summary>{rest.length} more</summary>
                    <ul className="job__list">
                      {rest.map((info) => <li key={info}>{info}</li>)}
                    </ul>
                  </details>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {education.length > 0 && (
        <ul className="edu mono">
          {education.map(({ id, title, company, yearsActive }) => (
            <li key={id}>
              <span className="edu__label">Education</span>
              {company}, {title} · {yearsActive}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default Resume;
