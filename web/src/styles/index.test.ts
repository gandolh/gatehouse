// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";

const stylesheet = readFileSync(join(import.meta.dirname, "index.css"), "utf8").replace(/^@import .*$/gm, "");

const PHONE = 390;
const WIDTHS = [320, 340, 360, 375, PHONE, 412, 640, 900, 1280];

// The test DOM's window is always 1024 px wide, so the stylesheet gets its vw lengths in px, for the width under test.
function nameSize(width: number, textPercent: number): number {
  const sheet = document.createElement("style");
  sheet.textContent = stylesheet.replace(/([\d.]+)vw/g, (_length, share) => `${(Number(share) * width) / 100}px`);
  document.head.replaceChildren(sheet);
  document.documentElement.dataset.look = "ninety-six";
  document.documentElement.style.fontSize = `${textPercent}%`;
  const name = document.createElement("h1");
  name.style.fontSize = "var(--text-wordmark)";
  document.body.replaceChildren(name);
  return Number.parseFloat(getComputedStyle(name).fontSize);
}

afterEach(() => {
  document.head.replaceChildren();
  document.body.replaceChildren();
  document.documentElement.removeAttribute("style");
  delete document.documentElement.dataset.look;
});

describe("the name at the top of the page in Ninety-six", () => {
  it.each([
    [100, 40],
    [115, 46],
    [130, 52],
    [150, 60],
    [200, 80],
  ])("on a phone, with the text at %i percent, is %i px", (text, size) => {
    expect(nameSize(PHONE, text)).toBeCloseTo(size, 1);
  });

  it.each([
    [320, 22.4],
    [340, 27.6],
    [360, 32.8],
    [375, 36.7],
    [640, 40],
    [900, 54],
    [1280, 60],
  ])("at the normal text size and %i px wide, takes the size that fits beside the buttons, %f px", (width, size) => {
    expect(nameSize(width, 100)).toBeCloseTo(size, 1);
  });

  it.each(WIDTHS)("at %i px wide, never gets smaller as the text gets larger", (width) => {
    const sizes = [100, 115, 130, 150, 200].map((text) => nameSize(width, text));
    expect(sizes).toEqual(sizes.toSorted((a, b) => a - b));
  });
});
