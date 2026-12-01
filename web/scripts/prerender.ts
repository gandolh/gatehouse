import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const PLACEHOLDER = "<!--app-->";

export function fillRoot(html: string, rendered: string): string {
  const parts = html.split(PLACEHOLDER);
  if (parts.length !== 2) {
    throw new Error(`index.html must hold ${PLACEHOLDER} exactly once; it holds it ${parts.length - 1} times.`);
  }
  return `${parts[0]}${rendered}${parts[1]}`;
}

const TITLE = "<title>Gatehouse</title>";

export function fillHead(html: string, head: string): string {
  const parts = html.split(TITLE);
  if (parts.length !== 2) {
    throw new Error(`index.html must hold ${TITLE} exactly once; it holds it ${parts.length - 1} times.`);
  }
  return `${parts[0]}${head}${parts[1]}`;
}

if (import.meta.main) {
  const page = fileURLToPath(new URL("../dist/index.html", import.meta.url));
  const entry = new URL("../dist-ssr/entry-server.js", import.meta.url);
  const server: unknown = await import(entry.href);
  if (typeof server !== "object" || server === null || !("render" in server) || typeof server.render !== "function") {
    throw new Error("dist-ssr/entry-server.js exports no render()");
  }
  if (!("head" in server) || typeof server.head !== "function") {
    throw new Error("dist-ssr/entry-server.js exports no head()");
  }
  const rendered: unknown = server.render();
  const head: unknown = server.head();
  if (typeof rendered !== "string") throw new Error("render() returned no HTML");
  if (typeof head !== "string") throw new Error("head() returned no HTML");
  writeFileSync(page, fillHead(fillRoot(readFileSync(page, "utf8"), rendered), head));
  console.log(`prerender: wrote the page into dist/index.html (${rendered.length} characters)`);
}
