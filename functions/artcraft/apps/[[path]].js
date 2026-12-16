// ArtCraft app router for /artcraft/apps/<app>/...
// - .wasm files come from the R2 bucket (pelex-artcraft-assets / artcraft-wasm / <app>/...).
// - Everything else (index.html, .js, .css, images) comes from the site's own files in
//   public/artcraft/apps/<app>/ in the repo.

const WASM_PREFIX = 'artcraft-wasm/';
const STATIC_PREFIX = '/public/artcraft/apps/';

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const rel = decodeURIComponent(url.pathname.replace(/^\/artcraft\/apps\//, '')).replace(/^\/+/, '');
  if (rel.includes('..')) return new Response('Not found', { status: 404 });

  if (rel.endsWith('.wasm')) {
    const bucket = context.env.ARTCRAFT_R2;
    if (!bucket) return new Response('ArtCraft storage is not connected to this site yet.', { status: 503 });
    const object = await bucket.get(WASM_PREFIX + rel);
    if (!object) return new Response('Not found', { status: 404 });
    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set('Content-Type', 'application/wasm');
    headers.set('ETag', object.httpEtag);
    headers.set('Cache-Control', 'public, max-age=86400');
    return new Response(object.body, { headers });
  }

  const file = rel === '' || rel.endsWith('/') ? rel + 'index.html' : rel;
  const target = new URL(STATIC_PREFIX + file, url.origin);
  return context.env.ASSETS.fetch(new Request(target));
}
