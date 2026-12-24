import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

const SITE = "https://guttermatter.com";

/** Priority hints for the generated sitemap. Anything unlisted falls back to 0.6. */
const PRIORITIES: Record<string, string> = {
  "/": "1.0",
  "/services": "0.9",
  "/contact": "0.9",
  "/reviews": "0.8",
  "/gallery": "0.7",
  "/company-info": "0.5",
  "/privacy": "0.2",
};

/**
 * One URL per JSON file in content/<folder>, taken from each file's `url` field:
 * a page with "url": "tonbridge" is built at /areas/tonbridge. Must match src/content/index.ts.
 */
function contentPageUrls(folder: string, prefix: string): string[] {
  const dir = path.resolve(__dirname, "content", folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".json"))
    .map((file) => ({ file, data: JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")) }))
    .filter(({ data }) => data.published === true) // drafts get no page and no sitemap entry
    .map(({ file, data }) => {
      if (typeof data.url !== "string" || !data.url) {
        throw new Error(`[content] ${folder}/${file} has no "url" field`);
      }
      return `${prefix}/${data.url}`;
    });
}

/**
 * Old addresses of published pages ("oldUrls" in content/services and content/areas). Each one
 * gets a small page that forwards to the current address, so links from Google and elsewhere still work.
 */
function oldAddressPages(folder: string, prefix: string): { from: string; to: string }[] {
  const dir = path.resolve(__dirname, "content", folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".json"))
    .map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")))
    .filter((data) => data.published === true && data.url)
    .flatMap((data) =>
      (Array.isArray(data.oldUrls) ? data.oldUrls : []).map((old: string) => ({
        from: `${prefix}/${old}`,
        to: `${prefix}/${data.url}`,
      })),
    );
}

/** The forwarding page: sends people and search engines to the current address. Addresses are already validated. */
function forwardingPage(to: string): string {
  const target = `${SITE}${to}`;
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page moved | Gutter Matter</title>
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)});</script>
</head>
<body>
<p>This page has moved to <a href="${to}">${target}</a>.</p>
</body>
</html>
`;
}

/** Walk dist/ and turn every emitted .html file into the URL it will be served at. */
function urlsFromBuild(dir: string, base = ""): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) {
      if (base === "" && entry.name === "admin") return []; // the CMS (public/admin) is not a page
      return urlsFromBuild(path.join(dir, entry.name), `${base}/${entry.name}`);
    }
    if (!entry.name.endsWith(".html")) return [];
    if (entry.name === "404.html") return []; // never list a noindex page in a sitemap
    const name = entry.name.replace(/\.html$/, "");
    return [name === "index" ? `${base}/` : `${base}/${name}`];
  });
}

/** Every "/assets/..." string anywhere in a content file — image fields the CMS writes. */
function assetPathsIn(value: unknown): string[] {
  if (typeof value === "string") return value.startsWith("/assets/") ? [value] : [];
  if (Array.isArray(value)) return value.flatMap(assetPathsIn);
  if (value && typeof value === "object") return Object.values(value).flatMap(assetPathsIn);
  return [];
}

/**
 * Fails the build if content/ points at an image that isn't in public/ (e.g. a photo deleted
 * from the CMS media library while a gallery project still uses it). The schema in
 * src/content/schema.ts checks shape; this checks the files actually exist. In dev it only warns.
 */
function contentAssetsPlugin(): Plugin {
  let isBuild = false;
  return {
    name: "content-assets-exist",
    configResolved(config) {
      isBuild = config.command === "build";
    },
    buildStart() {
      const contentDir = path.resolve(__dirname, "content");
      const jsonFiles = (dir: string): string[] =>
        fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
          e.isDirectory() ? jsonFiles(path.join(dir, e.name)) : e.name.endsWith(".json") ? [path.join(dir, e.name)] : [],
        );
      const missing = jsonFiles(contentDir).flatMap((file) =>
        assetPathsIn(JSON.parse(fs.readFileSync(file, "utf8")))
          .filter((asset) => !fs.existsSync(path.resolve(__dirname, "public", `.${decodeURI(asset)}`)))
          .map((asset) => `  - ${path.relative(__dirname, file)}: ${asset}`),
      );
      if (missing.length === 0) return;
      const message = `[content] Missing image files:\n${missing.join("\n")}`;
      if (isBuild) this.error(message);
      else console.warn(message);
    },
  };
}

/**
 * Serve the CMS (public/admin/index.html) at /admin and /admin/ in `vite dev` and `vite preview`.
 * Without this the SPA fallback answers /admin with the site's 404 page. Production does the
 * same with a rewrite in vercel.json.
 */
function adminRoutePlugin(): Plugin {
  const rewrite = (req: { url?: string }, _res: unknown, next: () => void) => {
    if (req.url && /^\/admin\/?(\?.*)?$/.test(req.url)) req.url = req.url.replace(/^\/admin\/?/, "/admin/index.html");
    next();
  };
  return {
    name: "admin-route",
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), contentAssetsPlugin(), adminRoutePlugin(),mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist"
  },
  ssgOptions: {
    // 'flat' emits dist/about.html rather than dist/about/index.html. Combined with
    // "cleanUrls": true in vercel.json, /about serves about.html with no redirect.
    dirStyle: "flat",
    includedRoutes(paths: string[]) {
      // The catch-all "*" route has no concrete path, so it is never prerendered on its
      // own. Rendering it at /404 produces dist/404.html, which Vercel serves — with a
      // real 404 status — for any URL that has no matching file.
      // Service and area pages: one URL per published JSON file in their content folder.
      return [
        ...paths,
        ...contentPageUrls("services", "/services"),
        ...contentPageUrls("areas", "/areas"),
        "/404",
      ];
    },
    onFinished() {
      // Generate the sitemap from what was actually built, rather than maintaining a
      // static file by hand. Add a route and it appears here automatically; delete one
      // and it disappears. The two can never drift apart.
      const dist = path.resolve(__dirname, "dist");
      const urls = urlsFromBuild(dist).sort();
      const today = new Date().toISOString().slice(0, 10);

      const body = urls
        .map((u) => {
          const loc = `${SITE}${u === "/" ? "/" : u}`;
          const isLocalPage = u.startsWith("/services/") || u.startsWith("/areas/");
          const priority = PRIORITIES[u] ?? (isLocalPage ? "0.8" : "0.6");
          return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
        })
        .join("\n");

      fs.writeFileSync(
        path.join(dist, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
      );
      console.log(`\n[sitemap] wrote ${urls.length} URLs to dist/sitemap.xml`);

      // Forwarding pages for old addresses. Written after the sitemap, so they are never listed in it.
      const forwards = [...oldAddressPages("services", "/services"), ...oldAddressPages("areas", "/areas")];
      for (const { from, to } of forwards) {
        const file = path.join(dist, `${from}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, forwardingPage(to));
        console.log(`[old address] ${from} -> ${to}`);
      }
    },
  },
}));
