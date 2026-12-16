// Serves ArtCraft web apps from the R2 bucket bound to this Pages project as ARTCRAFT_R2.
// Bucket layout: pelex-artcraft-assets / artcraft-wasm / <app> / files
// Request:  /artcraft/apps/photocraft/          -> R2 key  artcraft-wasm/photocraft/index.html
// Request:  /artcraft/apps/photocraft/app.js    -> R2 key  artcraft-wasm/photocraft/app.js

const ROOT_PREFIX = 'artcraft-wasm/';

const TYPES = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  json: 'application/json; charset=utf-8',
  wasm: 'application/wasm',
  svg: 'image/svg+xml',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  ico: 'image/x-icon',
  woff: 'font/woff',
  woff2: 'font/woff2',
  ttf: 'font/ttf',
  otf: 'font/otf',
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  ogg: 'audio/ogg',
  txt: 'text/plain; charset=utf-8',
};

export async function onRequestGet(context) {
  const bucket = context.env.ARTCRAFT_R2;
  if (!bucket) {
    return new Response('ArtCraft storage is not connected to this site yet.', { status: 503 });
  }

  const url = new URL(context.request.url);
  let path = decodeURIComponent(url.pathname.replace(/^\/artcraft\/apps\//, '')).replace(/^\/+/, '');
  if (path.includes('..')) return new Response('Not found', { status: 404 });
  if (!path || path.endsWith('/')) path += 'index.html';

  const key = ROOT_PREFIX + path;
  const object = await bucket.get(key);
  if (!object) return new Response('Not found', { status: 404 });

  const ext = (key.split('.').pop() || '').toLowerCase();
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set('Content-Type', TYPES[ext] || headers.get('Content-Type') || 'application/octet-stream');
  headers.set('ETag', object.httpEtag);
  headers.set('Cache-Control', 'public, max-age=86400');
  headers.set('X-Content-Type-Options', 'nosniff');
  return new Response(object.body, { headers });
}
