import React from "react";
import "./Stack.css";
import { useContent } from "../../content/ContentContext";

const Stack = () => {
  const { skills } = useContent();
  if (!skills.length) return null;

  return (
    <section className="stack container section" id="stack">
      <span className="section__eyebrow">07 / Stack</span>
      <h2 className="section__title">What I work with.</h2>
      <dl className="skills">
        {skills.map(({ id, title, items }) => (
          <div className="skills__row" key={id ?? title}>
            <dt className="mono">{title}</dt>
            <dd>{items.map((i) => (<span className="tag" key={i}>{i}</span>))}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Stack;
