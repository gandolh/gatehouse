import { useEffect, type RefObject } from "react";

const PARTS = ["head", "blurb", "actions"] as const;

function level(root: HTMLElement): void {
  for (const grid of root.querySelectorAll<HTMLElement>("[data-grid]")) {
    for (const part of PARTS) {
      const elements = [...grid.querySelectorAll<HTMLElement>(`[data-level="${part}"]`)];
      for (const element of elements) element.style.minHeight = "";
      const rows = new Map<number, HTMLElement[]>();
      for (const element of elements) {
        const card = element.closest("article");
        if (card === null || element.offsetParent === null) continue;
        const top = Math.round(card.offsetTop);
        rows.set(top, [...(rows.get(top) ?? []), element]);
      }
      for (const row of rows.values()) {
        if (row.length < 2) continue;
        const tallest = Math.max(...row.map((element) => element.offsetHeight));
        for (const element of row) element.style.minHeight = `${tallest}px`;
      }
    }
  }
}

export function useLevelRows(root: RefObject<HTMLElement | null>, cards: string): void {
  useEffect(() => {
    const element = root.current;
    if (element === null) return undefined;
    let frame = 0;
    const later = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        level(element);
      });
    };
    level(element);
    let width = element.clientWidth;
    const resize =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(() => {
            if (element.clientWidth === width) return;
            width = element.clientWidth;
            later();
          });
    resize?.observe(element);
    const attributes = new MutationObserver(later);
    attributes.observe(document.documentElement, { attributeFilter: ["data-view", "data-look"] });
    // A look's own fonts are fetched at the switch, long after `ready` has resolved.
    const fonts = "fonts" in document ? document.fonts : undefined;
    void fonts?.ready.then(later);
    fonts?.addEventListener("loadingdone", later);
    return () => {
      resize?.disconnect();
      attributes.disconnect();
      fonts?.removeEventListener("loadingdone", later);
      cancelAnimationFrame(frame);
    };
  }, [root, cards]);
}
