import { loadSettings } from "../../shared/content.js";

// Crawlers and link previews don't run JavaScript, so title / description / Open Graph
// are injected into the HTML from settings.seo (D1) on the way out. If the database is
// unreachable or has no seo key, the static tags in public/index.html are served unchanged.
export async function onRequest(context) {
  const res = await context.next();
  const url = new URL(context.request.url);
  if (!(res.headers.get("content-type") || "").includes("text/html") || url.pathname.startsWith("/api/")) return res;

  let seo;
  try {
    seo = (await loadSettings(context.env.DB)).seo;
  } catch {
    return res;
  }
  if (!seo || typeof seo !== "object") return res;

  const origin = url.origin;
  const image = seo.ogImage ? (/^https?:\/\//.test(seo.ogImage) ? seo.ogImage : origin + seo.ogImage) : "";
  const meta = (attr, name, value) => ({
    element(el) { if (value) el.setAttribute("content", value); },
  });
  return new HTMLRewriter()
    .on("title", { element(el) { if (seo.title) el.setInnerContent(seo.title); } })
    .on('meta[name="description"]', meta("name", "description", seo.description))
    .on('meta[property="og:title"]', meta("property", "og:title", seo.title))
    .on('meta[property="og:description"]', meta("property", "og:description", seo.description))
    .on('meta[property="og:image"]', meta("property", "og:image", image))
    .on('meta[name="twitter:title"]', meta("name", "twitter:title", seo.title))
    .on('meta[name="twitter:description"]', meta("name", "twitter:description", seo.description))
    .transform(res);
}
