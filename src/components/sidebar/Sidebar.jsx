import React, { useEffect, useState } from "react";
import "./Sidebar.css";
import { useContent } from "../../content/ContentContext";

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

const SunIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const Sidebar = ({ theme, switchTheme }) => {
  const { settings, caseStudies } = useContent();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Only link to sections that actually render.
  const links = [
    caseStudies.length > 0 && ["work", "Case studies"],
    ["approach", "How I work"],
    ["projects", "Projects"],
    ["experience", "Experience"],
    ["about", "About"],
  ].filter(Boolean);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="header__inner container">
        <a href="#home" className="header__name" onClick={close}>
          {settings.name}
          <span>{settings.role}</span>
        </a>

        <nav id="site-nav" className={open ? "header__nav is-open" : "header__nav"} aria-label="Sections">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={close}>{label}</a>
          ))}
          <a href="#contact" className="btn header__cta" onClick={close}>Get in touch</a>
        </nav>

        <div className="header__tools">
          <button
            className="header__theme"
            onClick={switchTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>
          <button className="header__toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-nav">
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Sidebar;
