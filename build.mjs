import { access, mkdir, writeFile } from "node:fs/promises";
import { formats } from "./content/formats.mjs";
import { guides, images, org, pagingMetrics, repo, studio } from "./content/guides.mjs";

const site = "https://localstudiodownload.github.io";
const jsonShowcase = site + "/json-visualizer-app/";
const jsonRepository = org + "/json-visualizer-app";
const output = new URL("./docs/", import.meta.url);
const home = {
  slug: "", label: "Local Studio", title: "Database Tools and File Format Guides",
  description: "Local Studio guides for opening, querying, designing and converting SQL Server, SQLite, PostgreSQL, MySQL, Access and other database files.",
  intro: "Find out how to open a database file, query its records, trace relationships or convert it. These guides cover nine database engines, plus CSV, JSON and Excel.",
  image: "harborline"
};
const pages = [home, ...guides, ...formats.map(format => ({
  ...format, label: format.name, description: format.intro
}))];
const pageBySlug = new Map(pages.map(page => [page.slug, page]));
const nav = ["database-tools", "database-viewers", "database-schema-visualization", "privacy-and-security"];

const escape = value => value.replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));
const route = slug => slug ? `/${slug}/` : "/";
const canonical = slug => site + route(slug);
const link = (url, label, attributes = "") => `<a href="${escape(url)}"${attributes}>${escape(label)}</a>`;
const pageLink = (slug, attributes = "") => link(route(slug), pageBySlug.get(slug).label, attributes);
const externalLink = (url, label) => link(url, label);

function screenshot(key, hero = false) {
  const [file, alt, caption] = images[key];
  const dimensions = 'width="1920" height="1080"';
  return `<figure class="screenshot">
    <a href="/media/${file}"><img src="/media/${file}" alt="${escape(alt)}" ${dimensions} ${hero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></a>
    <figcaption>${escape(caption)}</figcaption>
  </figure>`;
}

function sections(items = []) {
  return items.map(([heading, body]) => `<section class="prose"><h2>${escape(heading)}</h2><p>${escape(body)}</p></section>`).join("\n");
}

function cards(slugs, heading = "Related Guides") {
  if (!slugs?.length) return "";
  return `<section class="band">
    <h2>${escape(heading)}</h2>
    <div class="cards">${slugs.map(slug => {
      const page = pageBySlug.get(slug);
      return `<article class="card"><h3>${pageLink(slug)}</h3><p>${escape(page.description)}</p></article>`;
    }).join("")}</div>
  </section>`;
}

function directory() {
  return `<section class="band" id="formats">
    <h2>Database Engines and File Formats</h2>
    <form class="filter" role="search" hidden>
      <label for="file-format">Find an Engine or File Extension</label>
      <input type="search" id="file-format" placeholder="Search SQLite, .mdf, Parquet…" aria-controls="format-directory">
      <p id="filter-status" role="status"></p>
    </form>
    <div class="formats" id="format-directory">
      ${formats.map(format => `<a class="format" href="${route(format.slug)}"><strong>${escape(format.name)}</strong><span>${escape(format.files)}</span></a>`).join("\n")}
    </div>
  </section><script src="/assets/filter.js" defer></script>`;
}

function metrics() {
  return `<dl class="metrics" aria-label="SQLite Benchmark Results">${pagingMetrics.map(([number, label, note]) =>
    `<div><dt>${escape(label)}</dt><dd class="metric-number">${escape(number)}</dd><dd>${escape(note)}</dd></div>`
  ).join("")}</dl>`;
}

function homeBody() {
  return `<section class="hero">
    <div class="hero-copy"><h1>${escape(home.title)}</h1><p>${escape(home.intro)}</p>
      <div class="actions">${link("#formats", "Browse Database Formats", ' class="button"')}${link("/database-tools/", "Explore Database Tools", ' class="button secondary"')}</div>
    </div>
    ${screenshot("harborline", true)}
  </section>
  ${directory()}
  ${cards(["local-database-studio", "database-visualizer", "database-conversion", "privacy-and-security"], "Start With a Workflow")}
  <section class="band"><h2>Five Million SQLite Orders</h2>${metrics()}<p class="benchmark-link">${pageLink("benchmarks")}</p></section>
  <section class="prose band"><h2>JSON Visualizer</h2><p>Open nested JSON as an editable grid or an interactive map. The standalone HTML works offline and supports JSON, JSON Lines, NDJSON, and gzip copies.</p><p>${link(jsonShowcase, "Explore JSON Visualizer")} · ${link(jsonRepository, "JSON Visualizer Repository")} · ${pageLink("json")}</p></section>`;
}

function guideBody(page) {
  const actions = page.action ? `<div class="actions">${link(...page.action, ' class="button"')}${link(...page.secondary, ' class="button secondary"')}</div>` : "";
  return `<header class="heading">
    <h1>${escape(page.title)}</h1><p>${escape(page.intro)}</p>${actions}
  </header>
  ${page.metrics ? metrics() : ""}
  ${page.image ? screenshot(page.image, true) : ""}
  <div class="article">
    ${sections(page.sections)}
    ${page.links ? `<ul>${page.links.map(([href, label]) => `<li>${externalLink(href, label)}</li>`).join("")}</ul>` : ""}
  </div>
  ${page.gallery ? `<section class="band"><h2>Workspace Screenshots</h2><div class="gallery">${page.gallery.map(key => screenshot(key)).join("")}</div></section>` : ""}
  ${page.directory ? directory() : ""}
  ${cards(page.cards, page.slug === "database-tools" ? "Choose a Workflow" : "Related Guides")}`;
}

function formatBody(format) {
  const json = format.slug === "json";
  return `<header class="heading">
    <p class="crumb">${pageLink("database-viewers")}</p>
    <h1>${escape(format.title)}</h1><p>${escape(format.intro)}</p>
    <p class="file-types"><strong>File Types</strong> ${escape(format.files)}</p>
  </header>
  <div class="article">${sections([
    ["Choose the Right File", format.tip],
    ["Inspect the Data", format.task],
    ["Check Compatibility", format.limit]
  ])}
  <div class="actions">${json
    ? link(jsonShowcase, "Explore JSON Visualizer", ' class="button"') + link(jsonRepository, "JSON Visualizer Repository", ' class="button secondary"')
    : link(studio + "/app/?guide=sample", "Open Local Database Studio", ' class="button"') + pageLink("database-viewers", ' class="button secondary"')}</div></div>
  ${cards(format.related)}`;
}

function document(page, body, indexable = true) {
  const title = page.title + " | Local Studio";
  const image = images[page.image || "harborline"];
  const social = indexable ? `<link rel="canonical" href="${canonical(page.slug)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Local Studio">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(page.description)}">
  <meta property="og:url" content="${canonical(page.slug)}">
  <meta property="og:image" content="${site}/media/${image[0]}">
  <meta property="og:image:alt" content="${escape(image[1])}">
  <meta name="twitter:card" content="summary_large_image">` : '<meta name="robots" content="noindex">';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#15131e">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(page.description)}">
  ${social}
  <link rel="stylesheet" href="/assets/site.css">
</head>
<body>
  <a class="skip" href="#content">Skip to Content</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="brand" href="/" ${page.slug ? "" : 'aria-current="page"'}><span class="brand-mark" aria-hidden="true"></span>Local Studio</a>
      <nav aria-label="Main Navigation">${nav.map(slug => pageLink(slug, page.slug === slug ? ' aria-current="page"' : "")).join("")}</nav>
    </div>
  </header>
  <main id="content" class="shell">${body}</main>
  <footer class="site-footer">
    <div class="shell footer-inner"><p>Local Studio · Database Guides</p><nav aria-label="Project Links">
      ${externalLink(org + "/local-database-studio-app", "Local Database Studio Repository")}
      ${externalLink(org + "/database-visualizer-app", "Database Visualizer Repository")}
      ${externalLink(org, "Local Studio on GitHub")}
      ${externalLink(repo, "Site Source")}
      ${externalLink("https://github.com/maxisrichards", "Maxis Richards")}
      ${externalLink("https://opentechnologymovement.org/", "Open Technology Movement")}
    </nav></div>
  </footer>
</body>
</html>
`.replace(/^[ \t]+$/gm, "");
}

await Promise.all(Object.values(images).map(([file]) => access(new URL("media/" + file, output))));

for (const page of pages) {
  const outDir = new URL(page.slug ? page.slug + "/" : "./", output);
  const body = !page.slug ? homeBody() : page.files ? formatBody(page) : guideBody(page);
  await mkdir(outDir, { recursive: true });
  await writeFile(new URL("index.html", outDir), document(page, body));
}

await writeFile(new URL("404.html", output), document(
  { slug: "404", title: "Page Not Found", description: "Find a Local Studio database guide." },
  `<header class="heading"><h1>Page Not Found</h1><p>Choose a database format or return to the guide directory.</p><p>${pageLink("database-viewers")}</p></header>`,
  false
));
await writeFile(new URL(".nojekyll", output), "");
await writeFile(new URL("robots.txt", output), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
await writeFile(new URL("sitemap.xml", output), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url><loc>${canonical(page.slug)}</loc></url>`).join("\n")}
</urlset>
`);

console.log(`Built ${pages.length} database guide pages in docs/`);
