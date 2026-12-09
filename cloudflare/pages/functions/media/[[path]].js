// GET /media/<key>: serves objects from the R2 bucket.
export async function onRequestGet({ params, env }) {
  const key = (Array.isArray(params.path) ? params.path : [params.path]).filter(Boolean).join("/");
  if (!key || key.includes("..")) return new Response("Not found", { status: 404 });

  const obj = await env.MEDIA.get(key);
  if (!obj) return new Response("Not found", { status: 404 });

  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  if (!headers.get("content-type")) {
    const types = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", avif: "image/avif", svg: "image/svg+xml", pdf: "application/pdf" };
    const type = types[key.split(".").pop().toLowerCase()];
    if (type) headers.set("content-type", type);
  }
  headers.set("etag", obj.httpEtag);
  headers.set("cache-control", "public, max-age=86400");
  return new Response(obj.body, { headers });
}
