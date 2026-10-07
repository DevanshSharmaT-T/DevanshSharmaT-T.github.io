// Local preview of the static site. GitHub Pages serves these same files as-is,
// so this serves them raw instead of through Bun's HTML bundler.
const root = import.meta.dir;

const server = Bun.serve({
  port: Number(process.env.PORT ?? 4321),
  async fetch(req) {
    let path = decodeURIComponent(new URL(req.url).pathname);
    if (path.endsWith("/")) path += "index.html";
    if (path.includes("..")) return new Response("Bad request", { status: 400 });
    const file = Bun.file(root + path);
    if (await file.exists()) return new Response(file);
    // Like GitHub Pages: any missing path gets the site's own 404 page.
    return new Response(Bun.file(root + "/404.html"), { status: 404, headers: { "Content-Type": "text/html; charset=utf-8" } });
  },
});

console.log(`Serving ${server.url}`);
