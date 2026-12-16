// Serves /artcraft-wasm/<app>/<file> from the R2 bucket bound as ARTCRAFT_R2.
// Bucket layout: pelex-artcraft-assets / artcraft-wasm / <app> / <file>
// Request /artcraft-wasm/photocraft/x.wasm -> R2 key artcraft-wasm/photocraft/x.wasm

export async function onRequestGet({ env, params }) {
  const bucket = env.ARTCRAFT_R2;
  if (!bucket) return new Response("ArtCraft storage is not connected to this site yet.", { status: 503 });

  const app = String(params.app || "");
  const file = String(params.file || "");
  if (!app || !file || app.includes("..") || file.includes("..")) {
    return new Response("Not found", { status: 404 });
  }

  const object = await bucket.get("artcraft-wasm/" + app + "/" + file);
  if (!object) return new Response("Not found", { status: 404 });

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("Content-Type", file.endsWith(".js") ? "text/javascript; charset=utf-8" : "application/wasm");
  headers.set("ETag", object.httpEtag);
  headers.set("Cache-Control", "public, max-age=31536000, immutable");
  headers.set("X-Content-Type-Options", "nosniff");
  return new Response(object.body, { headers });
}
