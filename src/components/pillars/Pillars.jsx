import React from "react";
import "./Pillars.css";
import { useContent } from "../../content/ContentContext";

const Pillars = () => {
  const pillars = useContent().settings.pillars;
  if (!pillars?.items?.length) return null;

  return (
    <section className="pillars container section" id="what-i-do">
      <span className="section__eyebrow">02 / {pillars.eyebrow || "What I do"}</span>
      <h2 className="section__title">{pillars.title}</h2>
      {pillars.intro && <p className="section__intro">{pillars.intro}</p>}

      <ol className="pillars__list">
        {pillars.items.map(({ key, title, text }, i) => (
          <li className="pillar card" key={title}>
            <span className="pillar__key mono">{String(i + 1).padStart(2, "0")} / {key}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Pillars;
