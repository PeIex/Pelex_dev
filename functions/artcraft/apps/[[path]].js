// ArtCraft app pages and their JS/CSS/assets are deployed as static Pages files
// under public/artcraft/apps/. Pass through to the Pages asset server so these
// files are served from the deployment, not looked up in the WASM-only R2 bucket.
// WebAssembly remains handled by the dedicated /artcraft-wasm/* function.
export async function onRequest(context) {
  return context.next();
}
