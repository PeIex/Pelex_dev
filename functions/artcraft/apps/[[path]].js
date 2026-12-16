// ArtCraft application pages and their JS/CSS/assets are deployed as static
// Cloudflare Pages files under public/artcraft/apps/.
// Pass through to the Pages asset server instead of looking for these files
// in the WASM-only R2 bucket. WebAssembly keeps its dedicated route.
export async function onRequest(context) {
  return context.next();
}
