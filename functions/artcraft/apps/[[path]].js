// ArtCraft application pages and their JavaScript/CSS assets are shipped with
// the Cloudflare Pages deployment under public/artcraft/apps/.
//
// Do not read HTML/JS/CSS from R2 here. R2 is not the source of these files;
// the Pages asset binding is. WebAssembly has its own /artcraft-wasm/* route.
export async function onRequest(context) {
  const assets = context.env && context.env.ASSETS;
  if (!assets || typeof assets.fetch !== "function") {
    return new Response("ArtCraft Pages assets are not available.", {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }

  return assets.fetch(context.request);
}
