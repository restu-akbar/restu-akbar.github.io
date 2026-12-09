import { createContext, useContext, useEffect, useState } from "react";
import { bundled, fetchContent } from "./index";

const ContentContext = createContext(bundled);

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el && value) el.setAttribute(attr, value);
};

// Renders immediately with the bundled content, then swaps in live content from
// /api/content when it is available.
export const ContentProvider = ({ children }) => {
  const [data, setData] = useState(bundled);
  // Wait for the live content (or its failure) before first render, so the page lays out once.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchContent().then((live) => {
      if (cancelled) return;
      if (live) setData(live);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Keep the tab title in sync with settings.seo (crawlers get the same values from the Pages middleware).
  const seo = data.settings.seo;
  useEffect(() => {
    if (!seo) return;
    if (seo.title) document.title = seo.title;
    setMeta('meta[name="description"]', "content", seo.description);
  }, [seo]);

  return <ContentContext.Provider value={data}>
      {ready ? children : <div aria-busy="true" style={{ minHeight: "100vh" }} />}
    </ContentContext.Provider>;
};

export const useContent = () => useContext(ContentContext);
