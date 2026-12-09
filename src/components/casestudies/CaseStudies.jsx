import React from "react";
import "./CaseStudies.css";
import { useContent } from "../../content/ContentContext";
import { real, strip } from "../../content";

const Block = ({ n, label, children }) => (
  <div className="cs__block">
    <h4 className="mono"><span>{n}</span> {label}</h4>
    {children}
  </div>
);

const List = ({ items }) => (
  <ul className="cs__list">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

const CaseStudies = () => {
  const { caseStudies } = useContent();
  if (!caseStudies.length) return null;

  return (
    <section className="cs container section" id="work">
      <span className="section__eyebrow">03 / Case studies</span>
      <h2 className="section__title">Systems I took from problem to production.</h2>
      <p className="section__intro">Each one: where it started, what was wrong, what I built, and how it runs today.</p>

      <div className="cs__stack">
        {caseStudies.map((c) => {
          const built = real(c.built), runs = real(c.runs), outcome = real(c.outcome);
          const problem = strip(c.problem);
          let n = 0;
          const num = () => String(++n).padStart(2, "0");
          return (
            <article className="cs__item card" key={c.id} aria-labelledby={`cs-${c.id}`}>
              <header className="cs__head">
                <div className="cs__meta">
                  <span className="mono cs__tag">{c.tag}</span>
                  {c.badges.map((b) => <span className="badge" key={b}>{b}</span>)}
                </div>
                <h3 id={`cs-${c.id}`}>{c.title}</h3>
                {strip(c.context) && <p className="cs__context">{strip(c.context)}</p>}
              </header>

              <div className="cs__body">
                {problem && <Block n={num()} label="Problem"><p>{problem}</p></Block>}
                {built.length > 0 && <Block n={num()} label="What I built"><List items={built} /></Block>}
                {runs.length > 0 && <Block n={num()} label="How it runs"><List items={runs} /></Block>}
                {outcome.length > 0 && <Block n={num()} label="Outcome"><List items={outcome} /></Block>}
              </div>

              {c.tech.length > 0 && (
                <ul className="cs__tech" aria-label="Technology">
                  {c.tech.map((t) => <li key={t}><span className="tag">{t}</span></li>)}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default CaseStudies;
