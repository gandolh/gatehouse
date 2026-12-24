import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { checkPaths } from "./check-paths.ts";

const ORIGIN = "https://example.org";
const SHARE_TAG = `<meta property="og:image" content="${ORIGIN}/gatehouse/assets/share-i9.jpg">`;

function jpeg(width: number, height: number, { frame = 0xc0, length = 64 } = {}): Buffer {
  const thumbnail = [0xff, 0xd8, 0xff, 0xc0, 0x00, 0x08, 0x08, 0x00, 0x5a, 0x00, 0xa0, 0xff, 0xd9];
  const header = Buffer.from([
    ...[0xff, 0xd8],
    ...[0xff, 0xe1, 0x00, thumbnail.length + 2, ...thumbnail],
    ...[0xff, frame, 0x00, 0x08, 0x08, height >> 8, height & 0xff, width >> 8, width & 0xff, 0x03],
  ]);
  return Buffer.concat([header, Buffer.alloc(length - header.length)]);
}

const GOOD: Record<string, string | Buffer> = {
  "index.html": [
    "<!doctype html><html><head>",
    '<script type="module" crossorigin src="/gatehouse/assets/index-a1.js"></script>',
    '<link rel="stylesheet" crossorigin href="/gatehouse/assets/index-b2.css">',
    '<link rel="icon" href="/gatehouse/assets/icon-c3.svg">',
    '<link rel="canonical" href="https://example.org/">',
    SHARE_TAG,
    '</head><body><div id="root">',
    '<link rel="preload" as="image" imageSrcSet="/gatehouse/assets/small-d4.webp 400w, /gatehouse/assets/big-e5.webp 800w"/>',
    '<img src="/gatehouse/assets/big-e5.webp" srcSet="/gatehouse/assets/small-d4.webp 400w, /gatehouse/assets/big-e5.webp 800w">',
    '<a href="/trips/">Trips</a></div></body></html>',
  ].join(""),
  "assets/index-a1.js": [
    'const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/later-f6.js","assets/later-g7.css"])))=>i.map(i=>d[i]);',
    "const load=()=>import(`./later-f6.js`);",
    'const picture="/gatehouse/assets/big-e5.webp";',
    'fetch("/gatehouse-api/v1/health");',
  ].join("\n"),
  "assets/later-f6.js": "export const later = 1;",
  "assets/later-g7.css": ".later{outline:1px solid}",
  "assets/index-b2.css":
    '@font-face{src:url(/gatehouse/assets/font-h8.woff2) format("woff2"),url(./font-h8.woff2)}.x{background:url(data:image/png;base64,AAAA)}',
  "assets/font-h8.woff2": "font",
  "assets/icon-c3.svg": "<svg/>",
  "assets/small-d4.webp": "webp",
  "assets/big-e5.webp": "webp",
  "assets/share-i9.jpg": jpeg(1200, 630),
};

let dist: string;
afterEach(() => {
  rmSync(dist, { recursive: true, force: true });
});

function buildOutput(changes: Record<string, string | Buffer | undefined> = {}): string {
  dist = mkdtempSync(join(tmpdir(), "gatehouse-dist-"));
  for (const [file, text] of Object.entries({ ...GOOD, ...changes })) {
    if (text === undefined) continue;
    mkdirSync(dirname(join(dist, file)), { recursive: true });
    writeFileSync(join(dist, file), text);
  }
  return dist;
}

function page(from: string, to: string): string {
  const html = String(GOOD["index.html"]);
  if (!html.includes(from)) throw new Error(`the good page holds no ${from}`);
  return html.replace(from, to);
}

describe("checkPaths", () => {
  it("passes a build whose every file is under /gatehouse/, and leaves links and API paths alone", () => {
    const report = checkPaths(buildOutput(), ORIGIN);
    expect(report.problems).toEqual([]);
    expect(report.checked).toBeGreaterThanOrEqual(14);
  });

  it("fails a script tag outside the prefix", () => {
    const html = page("/gatehouse/assets/index-a1.js", "/assets/index-a1.js");
    expect(checkPaths(buildOutput({ "index.html": html }), ORIGIN).problems).toEqual([
      "index.html: /assets/index-a1.js reaches /assets/index-a1.js, outside /gatehouse/",
    ]);
  });

  it("fails a srcset candidate, a CSS url() and a lazy chunk that name no file", () => {
    const report = checkPaths(
      buildOutput({
        "assets/small-d4.webp": undefined,
        "assets/font-h8.woff2": undefined,
        "assets/later-f6.js": undefined,
      }),
      ORIGIN,
    );
    expect(report.problems).toEqual(
      expect.arrayContaining([
        "index.html: /gatehouse/assets/small-d4.webp reaches /gatehouse/assets/small-d4.webp, which names no file in dist/",
        "assets/index-b2.css: ./font-h8.woff2 reaches /gatehouse/assets/font-h8.woff2, which names no file in dist/",
        "assets/index-a1.js: ./later-f6.js reaches /gatehouse/assets/later-f6.js, which names no file in dist/",
        "assets/index-a1.js: assets/later-f6.js reaches /gatehouse/assets/later-f6.js, which names no file in dist/",
      ]),
    );
  });

  it("fails a file on another origin and a relative URL in the page, which is served at /", () => {
    const html = page("/gatehouse/assets/index-b2.css", "https://cdn.example.org/site.css").replace(
      "/gatehouse/assets/icon-c3.svg",
      "assets/icon-c3.svg",
    );
    expect(checkPaths(buildOutput({ "index.html": html }), ORIGIN).problems).toEqual([
      "index.html: https://cdn.example.org/site.css is on another origin; the page loads its files from /gatehouse/",
      "index.html: assets/icon-c3.svg reaches /assets/icon-c3.svg, outside /gatehouse/",
    ]);
  });

  it("fails anything beside index.html and assets/ at the top", () => {
    expect(checkPaths(buildOutput({ "robots.txt": "User-agent: *" }), ORIGIN).problems).toEqual([
      "robots.txt: only index.html and assets/ may sit at the top of dist/",
    ]);
  });

  it("fails a page with no og:image", () => {
    const report = checkPaths(buildOutput({ "index.html": page(SHARE_TAG, "") }), ORIGIN);
    expect(report.problems).toEqual(["index.html: no og:image; a shared link would show no picture"]);
  });

  it.each([
    "/gatehouse/assets/share-i9.jpg",
    "https://other.example.org/gatehouse/assets/share-i9.jpg",
    "https://example.org/assets/share-i9.jpg",
    "https://example.org/gatehouse/../assets/share-i9.jpg",
  ])("fails an og:image that is not the origin followed by /gatehouse/: %s", (url) => {
    const html = page(`${ORIGIN}/gatehouse/assets/share-i9.jpg`, url);
    expect(checkPaths(buildOutput({ "index.html": html }), ORIGIN).problems).toEqual([
      `index.html: og:image is ${url}; it must start with https://example.org/gatehouse/`,
    ]);
  });

  it("fails an og:image that names no file in the build", () => {
    expect(checkPaths(buildOutput({ "assets/share-i9.jpg": undefined }), ORIGIN).problems).toEqual([
      "index.html: og:image reaches /gatehouse/assets/share-i9.jpg, which names no file in dist/",
    ]);
  });

  it("passes a progressive JPEG of exactly 300,000 bytes", () => {
    const share = jpeg(1200, 630, { frame: 0xc2, length: 300_000 });
    expect(checkPaths(buildOutput({ "assets/share-i9.jpg": share }), ORIGIN).problems).toEqual([]);
  });

  it.each([
    [jpeg(1200, 600), "is 1200 by 600; it must be a JPEG of 1200 by 630"],
    [jpeg(600, 630), "is 600 by 630; it must be a JPEG of 1200 by 630"],
    [Buffer.from("\x89PNG not a jpeg"), "holds no JPEG frame header; it must be a JPEG of 1200 by 630"],
    [jpeg(1200, 630, { length: 300_001 }), "is 300001 bytes; it must be 300000 or less"],
  ])("fails a picture of the wrong size or weight (%#)", (share, problem) => {
    expect(checkPaths(buildOutput({ "assets/share-i9.jpg": share }), ORIGIN).problems).toEqual([
      `index.html: og:image ${problem}`,
    ]);
  });
});
