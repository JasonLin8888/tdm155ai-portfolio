import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { videoThumbnail } from "./embed.mjs";
import { colorModes } from "./palette.mjs";

export const site = {
  title: "Jason Lin",
  label: "TDM 155AI Portfolio",
  term: "TDM 155AI · Media Production in the Age of AI · Fall 2026",
};

// The three sections: folders in content/, the tabs in the header, and the boxes on the home page, in this order.
export const sections = [
  { slug: "weekly", title: "Weekly Work" },
  { slug: "midterm", title: "Midterm" },
  { slug: "final", title: "Final Projects" },
];

// Every Markdown file in content/ is a page at the same path (content/midterm/process/the-edit.md is
// /midterm/process/the-edit), and every folder is a page showing its README.md above what it holds. Names starting
// with "_" or "." are skipped (use _images/ for pictures). Keep this path literal so the deployment traces it.
export const contentRoot = path.join(process.cwd(), "content");

// Files that pages can embed or link to, served from /media/... (see app/media/).
export const mediaTypes = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".gif": "image/gif", ".webp": "image/webp",
  ".svg": "image/svg+xml", ".pdf": "application/pdf", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".wav": "audio/wav",
  ".mp4": "video/mp4", ".webm": "video/webm", ".mov": "video/quicktime",
};

const str = (value) => (typeof value === "string" ? value.trim() : "");

function number(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

// A single link or a list of links in frontmatter: `repo: https://…` or `repos: [{ title, href }]`.
function links(single, list, fallbackTitle) {
  const out = [];
  if (str(single)) out.push({ title: fallbackTitle, href: str(single) });
  if (Array.isArray(list)) {
    for (const item of list) {
      if (typeof item === "string" && item.trim()) out.push({ title: fallbackTitle, href: item.trim() });
      else if (str(item?.href)) out.push({ title: str(item.title) || fallbackTitle, href: str(item.href) });
    }
  }
  return out;
}

function titleFromSlug(slug) {
  return slug
    .replace(/^\d{1,2}[-_](?=\D)/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function colorMode(value, fallback = "off") {
  const mode = str(value).toLowerCase();
  return colorModes.includes(mode) ? mode : fallback;
}

function hrefFor(slug) {
  return slug ? `/${slug.split("/").map(encodeURIComponent).join("/")}` : "/";
}

function byOrder(a, b) {
  return a.order - b.order || a.title.localeCompare(b.title, undefined, { numeric: true });
}

async function parse(file) {
  const raw = await readFile(/* turbopackIgnore: true */ file, "utf8");
  let data = {};
  let content = raw;
  try {
    ({ data, content } = matter(raw));
  } catch {
    // Frontmatter that isn't valid YAML: show the page without it rather than fail the site.
    content = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
  }
  const heading = content.match(/^#\s+(.+)$/m)?.[1]?.trim();
  return { data, content, heading };
}

// What every page can say in its frontmatter, besides title/description/order:
// - layout: "project" (a hero with the finished video, then its parts as cards), "cards" (what it holds, as cards), or
//   nothing (a plain page with a list).
// - kicker, tagline, video: the hero on a project page. video is a YouTube/Vimeo/Google Drive link or a /file in public/.
// - doc, video, repo/repos, links: the buttons and embeds at the top of a page (used by the weekly pages). On a weekly
//   page, video is the reflection video, shown at the end of the page; reflection: [{ title, href }] lists one in parts.
// - cover: a picture shown on its card under the title and subtitle, relative to the folder (e.g. process/_images/x.jpg).
// - vertical: true shows the video as 9:16 (for a playlist of Shorts, which YouTube can't tell us).
// - chart: { title, columns: [{ title, items: [...] }] }, shown under a project page's hero (a know / learned / want chart).
// - subtitle: the short line on its card. status: a small label on its card ("In progress", "Coming soon").
function chart(value) {
  if (!value || typeof value !== "object" || !Array.isArray(value.columns)) return null;
  const columns = value.columns
    .filter((column) => column && typeof column === "object")
    .map((column) => ({ title: str(column.title), items: Array.isArray(column.items) ? column.items.map(String) : [] }));
  return columns.length ? { title: str(value.title), intro: str(value.intro), columns } : null;
}

// - videos: [link, link] shows several videos side by side in a project page's hero, in place of video.
// - picture, picture_caption: on a project page, a picture under the hero, before its parts (relative to the folder).
function fields(data, fallbackTitle, parentColors) {
  return {
    title: str(data.title) || fallbackTitle,
    description: str(data.description),
    eyebrow: str(data.eyebrow),
    subtitle: str(data.subtitle),
    cover: str(data.cover),
    status: str(data.status),
    layout: str(data.layout),
    kicker: str(data.kicker),
    tagline: str(data.tagline),
    video: str(data.video),
    vertical: data.vertical === true,
    chart: chart(data.chart),
    videos: (Array.isArray(data.videos) ? data.videos : []).map(str).filter(Boolean),
    picture: str(data.picture),
    pictureCaption: str(data.picture_caption),
    doc: str(data.doc),
    repos: links(data.repo, data.repos, "Repository"),
    links: links("", data.links, "Link"),
    reflection: links("", data.reflection, "Reflection"),
    updated: str(data.updated),
    author: str(data.author),
    order: number(data.order, 999),
    colors: colorMode(data.colors, parentColors),
  };
}

// A picture path from frontmatter, relative to the folder `dir`, as its /media/... address. Full URLs pass through.
function mediaHref(src, dir) {
  if (!src || /^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(src)) return src;
  const resolved = [];
  for (const part of [...dir.split("/"), ...src.split("/")]) {
    if (!part || part === ".") continue;
    part === ".." ? resolved.pop() : resolved.push(part);
  }
  return `/media/${resolved.map(encodeURIComponent).join("/")}`;
}

async function readFolder(dir, slug, parentTitle, parentColors = "off") {
  let entries = [];
  try {
    entries = await readdir(/* turbopackIgnore: true */ dir, { withFileTypes: true });
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  const readme = entries.find((entry) => entry.isFile() && /^readme\.md$/i.test(entry.name));
  const intro = readme ? await parse(path.join(dir, readme.name)) : { data: {}, content: "", heading: "" };
  const own = fields(intro.data, intro.heading || titleFromSlug(slug.split("/").pop() || "Home"), parentColors);
  const folder = {
    kind: "folder",
    slug,
    dir: slug,
    href: hrefFor(slug),
    ...own,
    picture: mediaHref(own.picture, slug),
    eyebrow: own.eyebrow || parentTitle,
    cover: own.cover && !/^https?:/.test(own.cover) ? `/media/${slug}/${own.cover.replace(/^\.\//, "")}` : own.cover,
    content: intro.content,
    docs: [],
    folders: [],
  };

  for (const entry of entries) {
    if (entry.name.startsWith("_") || entry.name.startsWith(".") || entry === readme) continue;
    const childSlug = slug ? `${slug}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      folder.folders.push(await readFolder(path.join(dir, entry.name), childSlug, slug ? folder.title : "", folder.colors));
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith(".md") || (!slug && entry.name === "home.md")) continue;
    const docSlug = childSlug.slice(0, -3);
    const { data, content, heading } = await parse(path.join(dir, entry.name));
    const docFields = fields(data, heading || titleFromSlug(entry.name.slice(0, -3)), folder.colors);
    folder.docs.push({ kind: "doc", slug: docSlug, dir: slug, href: hrefFor(docSlug), ...docFields, eyebrow: docFields.eyebrow || folder.title, content });
  }

  folder.docs.sort(byOrder);
  folder.folders.sort(byOrder);
  folder.count = folder.docs.length + folder.folders.reduce((sum, child) => sum + child.count, 0);
  return folder;
}

// The home page's title, intro, and the summary on each section's box: content/home.md.
export async function getHome() {
  let parsed = { data: {}, content: "" };
  try {
    parsed = await parse(path.join(contentRoot, "home.md"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const { data, content } = parsed;
  return { ...fields(data, site.title, "off"), content, slug: "", dir: "" };
}

export async function getRoot() {
  const root = await readFolder(contentRoot, "", "");
  addReading(root, await readReading());
  return root;
}

// content/_reading.md: per-page reading aids kept out of the pages themselves (so the project chats, which write those
// pages, never conflict with them). Its frontmatter is `pages:`, keyed by a page's path:
//   summary: three short lines shown as "The short version" at the top of the page.
//   fold: true folds the page away: each ## section closes under its heading, and a long table shows its first rows.
//   picture: the picture beside the summary, relative to the page (the page's first picture if left out).
async function readReading() {
  try {
    return matter(await readFile(/* turbopackIgnore: true */ path.join(contentRoot, "_reading.md"), "utf8")).data.pages || {};
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return {};
  }
}

const countWords = (text) => text
  .replace(/```[\s\S]*?```/g, " ")
  .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/[#>*_`|-]/g, " ")
  .split(/\s+/)
  .filter(Boolean).length;

// A path in a page (relative to its folder) → the address app/media serves it at.
export function mediaSrc(src, dir = "") {
  if (typeof src !== "string" || /^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(src)) return src;
  const parts = [...dir.split("/"), ...src.split("/")].filter((part) => part && part !== ".");
  const resolved = [];
  for (const part of parts) part === ".." ? resolved.pop() : resolved.push(part);
  return `/media/${resolved.map(encodeURIComponent).join("/")}`;
}

// The first picture a page shows: a picture, else a YouTube video's still (its own video first).
function firstPicture(entry) {
  const content = entry.content || "";
  const image = [...content.matchAll(/!\[[^\]]*\]\(\s*<?([^)\s>]+)>?[^)]*\)/g)]
    .map((match) => match[1])
    .find((src) => /\.(?:jpe?g|png|gif|webp)(?:[?#]|$)/i.test(src));
  if (image) return mediaSrc(image, entry.dir);
  const videos = [entry.video, ...[...content.matchAll(/\]\(\s*(https?:[^)\s]+)/g)].map((match) => match[1])];
  for (const video of videos) {
    const still = videoThumbnail(video);
    if (still) return still;
  }
  return "";
}

// Words, reading time, the picture for cards and lists, and the reading aids from content/_reading.md.
function addReading(folder, pages) {
  const visit = (entry) => {
    const own = pages[entry.slug] || {};
    entry.words = countWords(entry.content || "");
    entry.minutes = Math.max(1, Math.round(entry.words / 230));
    entry.summary = Array.isArray(own.summary) ? own.summary.map(String) : [];
    entry.fold = own.fold === true;
    entry.picture = own.picture ? mediaSrc(String(own.picture), entry.dir) : firstPicture(entry);
    // An "On this page" menu, for long pages with enough sections to need one.
    entry.toc = entry.words >= 1000 && (entry.content.match(/^## /gm) || []).length >= 4;
  };
  const walk = (node) => {
    visit(node);
    node.docs.forEach(visit);
    node.folders.forEach(walk);
    // A folder's picture for its card: its cover, else its own first picture, else its first page's.
    node.thumb = node.cover || node.picture || [...node.docs, ...node.folders].map((item) => item.thumb || item.picture).find(Boolean) || "";
    node.docs.forEach((doc) => { doc.thumb = doc.picture; });
  };
  walk(folder);
}

// Pages people can find; anything with `draft: true`-style hiding can be added here later.
function flatten(folder, out = []) {
  if (folder.slug) out.push(folder);
  out.push(...folder.docs);
  for (const child of folder.folders) flatten(child, out);
  return out;
}

export async function getEntries() {
  return flatten(await getRoot());
}

// The entry at a path, the folders above it (for breadcrumbs), and the documents beside it (for the pager).
export async function getEntry(segments) {
  const parts = segments.map((segment) => decodeURIComponent(segment));
  let folder = await getRoot();
  const trail = [];
  for (let i = 0; i < parts.length; i++) {
    const slug = parts.slice(0, i + 1).join("/");
    const last = i === parts.length - 1;
    const child = folder.folders.find((entry) => entry.slug === slug);
    if (child && last) return { entry: child, trail, siblings: [] };
    if (child) {
      trail.push(child);
      folder = child;
      continue;
    }
    const doc = last && folder.docs.find((entry) => entry.slug === slug);
    return doc ? { entry: doc, trail, siblings: folder.docs } : null;
  }
  return null;
}

// Every embeddable file in content/ (pictures, PDFs, audio), as path segments, so /media/... can be built ahead of time.
export async function getMediaFiles(dir = contentRoot, prefix = []) {
  const out = [];
  let entries = [];
  try {
    entries = await readdir(/* turbopackIgnore: true */ dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    if (entry.isDirectory()) out.push(...(await getMediaFiles(path.join(dir, entry.name), [...prefix, entry.name])));
    else if (mediaTypes[path.extname(entry.name).toLowerCase()]) out.push([...prefix, entry.name]);
  }
  return out;
}

// The file behind a /media/... address, or null if it's outside content/.
export function mediaFile(segments) {
  const file = path.resolve(contentRoot, ...segments.map((segment) => decodeURIComponent(segment)));
  return file.startsWith(contentRoot + path.sep) ? file : null;
}

// Relative links resolve from the linking document's folder, so links written for GitHub or Obsidian work here too.
export function resolveMarkdownHref(href, dir = "") {
  if (!href) return "#";
  if (/^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(href)) return href;
  const [pathname, hash = ""] = href.split("#");
  let target = path.posix.normalize(path.posix.join(dir, decodeURIComponent(pathname)));
  target = target.replace(/\.md$/i, "").replace(/(?:^|\/)readme$/i, "").replace(/\/$/, "");
  if (target === "." || target.startsWith("..")) target = "";
  return `${hrefFor(target)}${hash ? `#${hash}` : ""}`;
}

// The walk-through: every page in the order the Next button visits them. Each folder comes first, then its folders
// (in order, each with everything inside it), then its documents: the same order its page lists them in. So Weekly
// Work, Week 1, Week 2, …, the Midterm and its parts, Final Projects, each final project and its parts, then the pages
// left in Final Projects. Each stop knows its section, and the project it's in (a folder with `layout: project`), with
// that project's place among the projects beside it ("II of III").
// Only pages up to three levels under home are on the walk (Final Projects › AI Short Drama › Inspiration), so Next skims
// the site; the pages inside those (Inspiration › What I read and watch) are reached from their parent's links, and
// their only button goes back. `all` returns every page in the same order (for the "You are here" bar).
export const WALK_DEPTH = 3;

export async function getWalk({ all = false } = {}) {
  const root = await getRoot();
  const stops = [];
  const visit = (folder, siblings, section, project) => {
    if (folder.layout === "project") {
      const projects = siblings.filter((item) => item.layout === "project");
      project = { slug: folder.slug, title: folder.title, index: projects.indexOf(folder), count: projects.length };
    }
    stops.push({ entry: folder, section, project });
    for (const child of folder.folders) visit(child, folder.folders, section, project);
    for (const doc of folder.docs) stops.push({ entry: doc, section, project });
  };
  for (const folder of root.folders) visit(folder, root.folders, { slug: folder.slug, title: folder.title }, null);
  return all ? stops : stops.filter((stop) => stop.entry.slug.split("/").length <= WALK_DEPTH);
}
