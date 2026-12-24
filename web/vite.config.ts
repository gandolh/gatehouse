import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { displayAddress, ownerSection, publicCards, resolveLink } from "@gatehouse/shared";
import { loadCards } from "@gatehouse/shared/load";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin, type ProxyOptions } from "vite";
import { DEV_ORIGIN, gatehouseOrigin } from "./scripts/origin.ts";

const BASE = "/gatehouse/";

const CARD_LIST = fileURLToPath(new URL("../content/cards.json", import.meta.url));
const PICTURES = fileURLToPath(new URL("../content/images/", import.meta.url));
const SHARE_PICTURE = fileURLToPath(new URL("../content/share.jpg", import.meta.url));

const CARD_MODULE = "virtual:gatehouse-cards";
const CARD_MODULE_ID = `\0${CARD_MODULE}`;

function webpSize(file: string): { width: number; height: number } {
  const bytes = readFileSync(file);
  const lossy =
    bytes.toString("latin1", 0, 4) === "RIFF" &&
    bytes.toString("latin1", 8, 16) === "WEBPVP8 " &&
    bytes[23] === 0x9d &&
    bytes[24] === 0x01 &&
    bytes[25] === 0x2a;
  if (!lossy) throw new Error(`${file}: not a lossy webp (a VP8 chunk); convert it before it goes on a card.`);
  return { width: bytes.readUInt16LE(26) & 0x3fff, height: bytes.readUInt16LE(28) & 0x3fff };
}

function cardModule(): Plugin {
  let origin = DEV_ORIGIN;
  return {
    name: "gatehouse-cards",
    config(_config, { command, isPreview }) {
      origin = gatehouseOrigin(command === "build" && isPreview !== true);
    },
    resolveId(id) {
      return id === CARD_MODULE ? CARD_MODULE_ID : undefined;
    },
    load(id) {
      if (id !== CARD_MODULE_ID) return undefined;
      this.addWatchFile(CARD_LIST);
      const list = loadCards(CARD_LIST);
      const pictures: string[] = [];
      const picture = (image: string) => {
        const file = `${PICTURES}${image}`;
        this.addWatchFile(file);
        pictures.push(file);
        return { src: `\0picture:${pictures.length - 1}`, ...webpSize(file) };
      };
      const sections = publicCards(list).map((section) => ({
        id: section.id,
        title: section.title,
        line: section.line,
        compact: section.compact === true,
        cards: section.cards.map((card) => ({
          id: card.id,
          name: card.name,
          href: resolveLink(card.href, origin),
          address: displayAddress(card.href),
          ownAddress: card.href.startsWith("host:"),
          access: card.access,
          image: card.image === null ? null : picture(card.image),
          blurb: card.blurb,
          more: card.more,
          docs: card.docs,
          source: card.source,
        })),
      }));
      const data = JSON.stringify(
        { site: list.site, access: list.access, sections, ownerSection: ownerSection(list) },
        null,
        2,
      );
      const body = data.replace(/"\\u0000picture:(\d+)"/g, (_match, index: string) => `picture${index}`);
      const imports = pictures.map((file, index) => `import picture${index} from ${JSON.stringify(file)};`);
      return `${imports.join("\n")}\nexport default ${body};\n`;
    },
  };
}

const FAVICON = [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">',
  '<rect width="32" height="32" rx="7" fill="#171a20"/>',
  '<path d="M9 25V15a7 7 0 0 1 14 0v10" fill="none" stroke="#f6f7f9" stroke-width="3" stroke-linecap="round"/>',
  "</svg>",
].join("");

function headAssets(): Plugin {
  let base = "/";
  let icon: string | undefined;
  let share = "";
  let origin = DEV_ORIGIN;
  return {
    name: "gatehouse-head",
    config(_config, { command, isPreview }) {
      origin = gatehouseOrigin(command === "build" && isPreview !== true);
    },
    configResolved(config) {
      base = config.base;
    },
    generateBundle() {
      icon = this.getFileName(this.emitFile({ type: "asset", name: "favicon.svg", source: FAVICON }));
      const picture = readFileSync(SHARE_PICTURE);
      share = this.getFileName(this.emitFile({ type: "asset", name: "share.jpg", source: picture }));
    },
    transformIndexHtml: {
      order: "post",
      handler(_html, context) {
        const tags: { tag: string; attrs?: Record<string, string | boolean>; children?: string; injectTo: "head" }[] =
          [];
        const bundle = context.bundle;
        if (bundle === undefined) {
          const href = `data:image/svg+xml,${encodeURIComponent(FAVICON)}`;
          return [{ tag: "link", attrs: { rel: "icon", type: "image/svg+xml", href }, injectTo: "head" }];
        }
        const font = Object.keys(bundle).find((name) => /(^|\/)geist-latin-wght-normal-[\w-]+\.woff2$/.test(name));
        if (font === undefined) throw new Error("the build holds no Geist latin font file to preload");
        const preload = `var l=document.createElement("link");l.rel="preload";l.as="font";l.type="font/woff2";l.crossOrigin="";l.href=${JSON.stringify(`${base}${font}`)};document.head.appendChild(l);`;
        tags.push({
          tag: "script",
          children: `if(document.documentElement.dataset.look==="profile"){${preload}}`,
          injectTo: "head",
        });
        if (icon !== undefined) {
          tags.push({
            tag: "link",
            attrs: { rel: "icon", type: "image/svg+xml", href: `${base}${icon}` },
            injectTo: "head",
          });
        }
        const card = [
          ["og:type", "website"],
          ["og:url", `${origin}/`],
          ["og:image", `${origin}${base}${share}`],
          ["og:image:width", "1200"],
          ["og:image:height", "630"],
          ["og:image:alt", "The Gatehouse page: one card for each app, in sections"],
        ] as const;
        for (const [property, content] of card) {
          tags.push({ tag: "meta", attrs: { property, content }, injectTo: "head" });
        }
        tags.push({ tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" }, injectTo: "head" });
        return tags;
      },
    },
  };
}

const proxy: Record<string, ProxyOptions> = { "/gatehouse-api": { target: "http://127.0.0.1:8815" } };

export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview === true ? BASE : "/",
  plugins: [react(), tailwindcss(), cardModule(), headAssets()],
  publicDir: false,
  optimizeDeps: { include: ["zod"] },
  server: { port: 5182, strictPort: true, proxy },
  preview: { port: 4182, strictPort: true, proxy },
}));
