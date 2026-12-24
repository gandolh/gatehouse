// @vitest-environment jsdom
import { act, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useLevelRows } from "./useLevelRows";

// jsdom lays nothing out, so each head carries the height its text would take, and one row holds both cards.
let heights: Record<string, [number, number]> = {};

function Row() {
  const ref = useRef<HTMLDivElement>(null);
  useLevelRows(ref, "cards");
  return (
    <div ref={ref}>
      <div data-grid>
        <article>
          <h3 data-level="head" data-card="0" />
        </article>
        <article>
          <h3 data-level="head" data-card="1" />
        </article>
      </div>
    </div>
  );
}

let root: Root;
let host: HTMLDivElement;
let fonts: EventTarget;

const minHeights = () => [...host.querySelectorAll<HTMLElement>("h3")].map((head) => head.style.minHeight);

// A mutation is delivered in a microtask and the measuring waits for the next frame.
async function settle(change: () => void) {
  await act(async () => {
    change();
    await Promise.resolve();
  });
  vi.advanceTimersToNextFrame();
}

beforeEach(async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame"] });
  heights = { profile: [40, 60], terminal: [90, 50] };
  document.documentElement.dataset.look = "profile";
  fonts = Object.assign(new EventTarget(), { ready: Promise.resolve() });
  Object.defineProperty(document, "fonts", { configurable: true, value: fonts });
  Object.defineProperty(HTMLElement.prototype, "offsetParent", { configurable: true, get: () => document.body });
  Object.defineProperty(HTMLElement.prototype, "offsetHeight", {
    configurable: true,
    get(this: HTMLElement) {
      return heights[document.documentElement.dataset.look ?? ""]?.[Number(this.dataset.card)] ?? 0;
    },
  });
  host = document.body.appendChild(document.createElement("div"));
  root = createRoot(host);
  await settle(() => {
    root.render(<Row />);
  });
});

afterEach(() => {
  act(() => {
    root.unmount();
  });
  host.remove();
  Reflect.deleteProperty(HTMLElement.prototype, "offsetParent");
  Reflect.deleteProperty(HTMLElement.prototype, "offsetHeight");
  Reflect.deleteProperty(document, "fonts");
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("useLevelRows", () => {
  it("levels the row again when the look changes", async () => {
    expect(minHeights()).toEqual(["60px", "60px"]);
    await settle(() => {
      document.documentElement.dataset.look = "terminal";
    });
    expect(minHeights()).toEqual(["90px", "90px"]);
  });

  it("levels the row again when fonts finish loading, until it unmounts", async () => {
    heights.profile = [40, 75];
    await settle(() => {
      fonts.dispatchEvent(new Event("loadingdone"));
    });
    expect(minHeights()).toEqual(["75px", "75px"]);

    const heads = [...host.querySelectorAll<HTMLElement>("h3")];
    act(() => {
      root.unmount();
    });
    heights.profile = [40, 99];
    await settle(() => {
      fonts.dispatchEvent(new Event("loadingdone"));
    });
    expect(heads.map((head) => head.style.minHeight)).toEqual(["75px", "75px"]);
  });
});
