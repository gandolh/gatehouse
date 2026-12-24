import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { gatehouseOrigin } from "./origin.ts";

export const BASE = "/gatehouse/";

const SHARE_WIDTH = 1200;
const SHARE_HEIGHT = 630;
const SHARE_BYTES = 300_000;

const TOP_LEVEL = new Set(["index.html", "assets"]);

const LOADED_RELS = new Set(["stylesheet", "preload", "modulepreload", "icon", "apple-touch-icon", "manifest"]);

const TAG = /<(script|link|img|source)\b([^>]*)>/gi;
const META = /<meta\b([^>]*)>/gi;
const ATTRIBUTE = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
const CSS_URL = /url\(\s*(["']?)([^"')]+)\1\s*\)/g;
const SCRIPT_REFERENCE =
  /(["'`])((?:\.{1,2}\/|\/)?[\w@.-]+(?:\/[\w@.-]+)*\.(?:m?js|css|woff2?|ttf|otf|webp|avif|png|jpe?g|gif|svg|ico|webmanifest))\1/g;
const PRELOAD_DEPENDENCIES = /__vite__mapDeps\s*=\s*\([^)]*\[([^\]]*)\]/g;

interface Reference {
  file: string;
  url: string;
  path: string | undefined;
}

export interface PathReport {
  checked: number;
  problems: string[];
}

function filesIn(folder: string): string[] {
  return readdirSync(folder, { recursive: true, encoding: "utf8" })
    .filter((name) => statSync(join(folder, name)).isFile())
    .map((name) => name.split(sep).join("/"));
}

function pathOf(url: string, from: string): string | undefined {
  const resolved = new URL(url, `http://gatehouse.invalid${from}`);
  return resolved.origin === "http://gatehouse.invalid" ? resolved.pathname : undefined;
}

function isInline(url: string): boolean {
  return url === "" || url.startsWith("#") || /^(data|blob):/i.test(url);
}

function attributesOf(tag: string): Map<string, string> {
  const attributes = new Map<string, string>();
  for (const [, name = "", double, single, bare] of tag.matchAll(ATTRIBUTE)) {
    attributes.set(name.toLowerCase(), (double ?? single ?? bare ?? "").replaceAll("&amp;", "&"));
  }
  return attributes;
}

function srcsetUrls(value: string): string[] {
  return value
    .split(",")
    .map((candidate) => candidate.trim().split(/\s+/)[0] ?? "")
    .filter((url) => url !== "");
}

function htmlUrls(html: string): string[] {
  const urls: string[] = [];
  for (const [, tagName = "", body = ""] of html.matchAll(TAG)) {
    const attributes = attributesOf(body);
    const tag = tagName.toLowerCase();
    if (tag === "link") {
      const rels = (attributes.get("rel") ?? "").toLowerCase().split(/\s+/);
      if (!rels.some((rel) => LOADED_RELS.has(rel))) continue;
      const href = attributes.get("href");
      if (href !== undefined) urls.push(href);
      urls.push(...srcsetUrls(attributes.get("imagesrcset") ?? ""));
    } else {
      const src = attributes.get("src");
      if (src !== undefined) urls.push(src);
      urls.push(...srcsetUrls(attributes.get("srcset") ?? ""));
    }
  }
  return [...urls, ...cssUrls(html)];
}

function cssUrls(css: string): string[] {
  return [...css.matchAll(CSS_URL)].map((match) => (match[2] ?? "").trim());
}

function scriptReferences(script: string, from: string): { url: string; path: string | undefined }[] {
  const preloads = new Set<string>();
  for (const [, list = ""] of script.matchAll(PRELOAD_DEPENDENCIES)) {
    for (const [, , url = ""] of list.matchAll(SCRIPT_REFERENCE)) preloads.add(url);
  }
  return [...script.matchAll(SCRIPT_REFERENCE)].map(([, , url = ""]) => {
    const bare = !url.startsWith("/") && !url.startsWith(".");
    return { url, path: bare && preloads.has(url) ? `${BASE}${url}` : pathOf(url, from) };
  });
}

function fileNamed(dist: string, path: string): string | undefined {
  const target = join(dist, decodeURIComponent(path.slice(BASE.length)));
  const inside = !relative(dist, target).startsWith("..");
  return inside && existsSync(target) && statSync(target).isFile() ? target : undefined;
}

function jpegSize(bytes: Buffer): { width: number; height: number } | undefined {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return undefined;
  let at = 2;
  while (at + 9 <= bytes.length && bytes[at] === 0xff) {
    const marker = bytes[at + 1];
    if (marker === 0xc0 || marker === 0xc2) {
      return { height: bytes.readUInt16BE(at + 5), width: bytes.readUInt16BE(at + 7) };
    }
    at += 2 + bytes.readUInt16BE(at + 2);
  }
  return undefined;
}

function sharePictureProblems(dist: string, html: string, origin: string): string[] {
  const url = [...html.matchAll(META)]
    .map(([, body = ""]) => attributesOf(body))
    .find((attributes) => attributes.get("property") === "og:image")
    ?.get("content");
  if (url === undefined) return ["no og:image; a shared link would show no picture"];

  const prefix = `${origin}${BASE}`;
  const path = url.startsWith(prefix) ? new URL(url).pathname : "";
  if (!path.startsWith(BASE)) return [`og:image is ${url}; it must start with ${prefix}`];
  const file = fileNamed(dist, path);
  if (file === undefined) return [`og:image reaches ${path}, which names no file in dist/`];

  const bytes = readFileSync(file);
  const size = jpegSize(bytes);
  const wanted = `it must be a JPEG of ${SHARE_WIDTH} by ${SHARE_HEIGHT}`;
  if (size === undefined) return [`og:image holds no JPEG frame header; ${wanted}`];
  if (size.width !== SHARE_WIDTH || size.height !== SHARE_HEIGHT) {
    return [`og:image is ${size.width} by ${size.height}; ${wanted}`];
  }
  if (bytes.length > SHARE_BYTES) return [`og:image is ${bytes.length} bytes; it must be ${SHARE_BYTES} or less`];
  return [];
}

export function checkPaths(dist: string, origin: string): PathReport {
  const problems: string[] = [];
  if (!existsSync(join(dist, "index.html"))) problems.push("index.html: missing; the page must be dist/index.html");
  for (const name of readdirSync(dist)) {
    if (!TOP_LEVEL.has(name)) problems.push(`${name}: only index.html and assets/ may sit at the top of dist/`);
  }

  const references: Reference[] = [];
  for (const file of filesIn(dist)) {
    const from = file === "index.html" ? "/" : `${BASE}${file}`;
    const text = () => readFileSync(join(dist, file), "utf8");
    if (file.endsWith(".html")) {
      for (const url of htmlUrls(text())) references.push({ file, url, path: pathOf(url, from) });
    } else if (file.endsWith(".css")) {
      for (const url of cssUrls(text())) references.push({ file, url, path: pathOf(url, from) });
    } else if (/\.m?js$/.test(file)) {
      for (const reference of scriptReferences(text(), from)) references.push({ file, ...reference });
    }
  }

  const checked = references.filter((reference) => !isInline(reference.url));
  for (const { file, url, path } of checked) {
    if (path === undefined) {
      problems.push(`${file}: ${url} is on another origin; the page loads its files from ${BASE}`);
    } else if (!path.startsWith(BASE)) {
      problems.push(`${file}: ${url} reaches ${path}, outside ${BASE}`);
    } else {
      if (fileNamed(dist, path) === undefined) {
        problems.push(`${file}: ${url} reaches ${path}, which names no file in dist/`);
      }
    }
  }
  const page = join(dist, "index.html");
  if (existsSync(page)) {
    const found = sharePictureProblems(dist, readFileSync(page, "utf8"), origin);
    problems.push(...found.map((problem) => `index.html: ${problem}`));
  }
  return { checked: checked.length, problems };
}

if (import.meta.main) {
  const dist =
    process.argv[2] === undefined ? fileURLToPath(new URL("../dist", import.meta.url)) : resolve(process.argv[2]);
  const { checked, problems } = checkPaths(dist, gatehouseOrigin(true));
  if (problems.length > 0) {
    console.error(`check-paths: ${problems.length} problem(s) in ${dist}:`);
    for (const problem of problems) console.error(`  ${problem}`);
    process.exit(1);
  }
  console.log(`check-paths: ${checked} references, each under ${BASE} and naming a file in dist/, and og:image`);
}
