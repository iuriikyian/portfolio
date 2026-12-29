// Content loading helpers. All Markdown lives in /content and is bundled lazily:
// each file becomes its own chunk, fetched when a route loader asks for it.

const markdownFiles = import.meta.glob("/content/**/*.md", {
  query: "?raw",
  import: "default",
});

const imageFiles = import.meta.glob(
  "/content/images/**/*.{png,jpg,jpeg,gif,svg,webp}",
  {
    query: "?url",
    import: "default",
    eager: true,
  },
);

/**
 * Minimal front matter parser: a leading `---` block of `key: value` lines.
 * Returns { meta, body }.
 */
export function parseFrontMatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { meta: {}, body: raw };
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line
      .slice(idx + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    if (key) meta[key] = value;
  }
  return { meta, body: raw.slice(match[0].length) };
}

/** Load one Markdown document by path relative to /content, without extension. */
export async function loadDocument(name) {
  const importer = markdownFiles[`/content/${name}.md`];
  if (!importer) {
    throw new Response(`Content "${name}" not found`, {
      status: 404,
      statusText: "Not Found",
    });
  }
  return parseFrontMatter(await importer());
}

/** Load all documents in a /content subfolder, sorted by `order` then title. */
export async function loadCollection(folder) {
  const prefix = `/content/${folder}/`;
  const entries = Object.entries(markdownFiles).filter(([path]) =>
    path.startsWith(prefix),
  );
  const docs = await Promise.all(
    entries.map(async ([path, importer]) => {
      const { meta, body } = parseFrontMatter(await importer());
      const slug = path.slice(prefix.length, -".md".length);
      return { slug, meta, body };
    }),
  );
  return docs.sort(
    (a, b) =>
      (Number(a.meta.order) || 999) - (Number(b.meta.order) || 999) ||
      (a.meta.title || a.slug).localeCompare(b.meta.title || b.slug),
  );
}

/**
 * Split a front matter list value into items.
 * Accepts `a, b, c` or `[a, b, c]`; returns [] for empty/missing values.
 */
export function parseList(value) {
  if (!value) return [];
  return value
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((item) => item.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

/** URL of a technology logo stored as content/images/logo/<name>.svg, or undefined. */
export function logoUrl(name) {
  return imageFiles[`/content/images/logo/${name.toLowerCase()}.svg`];
}

// Downloadable documents (e.g. the CV as PDF) in content/docs, bundled as hashed asset URLs.
const docFiles = import.meta.glob("/content/docs/**/*.pdf", {
  query: "?url",
  import: "default",
  eager: true,
});

/**
 * Resolve a link used in Markdown (e.g. `docs/cv.pdf`) to a bundled document URL.
 * Links that are not files in content/docs are returned unchanged.
 */
export function resolveDocument(href) {
  if (!href || /^(https?:|mailto:|tel:|#|\/\/)/.test(href)) return href;
  const clean = href.replace(/^(\.\/|\.\.\/|\/)+/, "").replace(/^content\//, "");
  return docFiles[`/content/${clean}`] ?? href;
}

/** Resolve an image reference used in Markdown (e.g. `images/photo.jpg`) to a bundled URL. */
export function resolveImage(src) {
  if (!src || /^(https?:|data:|\/\/)/.test(src)) return src;
  const clean = src.replace(/^(\.\/|\.\.\/|\/)+/, "").replace(/^content\//, "");
  return imageFiles[`/content/${clean}`] ?? src;
}
