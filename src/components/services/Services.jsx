import React from "react";
import "./Services.css";
import { useContent } from "../../content/ContentContext";

const Services = () => {
  const approach = useContent().settings.approach;
  if (!approach?.steps?.length) return null;

  return (
    <section className="services container section" id="approach">
      <span className="section__eyebrow">04 / How I work</span>
      <h2 className="section__title">{approach.title}</h2>
      <p className="section__intro">{approach.intro}</p>

      <ol className="steps">
        {approach.steps.map(({ title, text }, i) => (
          <li className="step" key={title}>
            <span className="step__node mono" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Services;
