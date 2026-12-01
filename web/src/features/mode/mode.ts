import { useSyncExternalStore } from "react";

export type Mode = "light" | "dark" | "system";

const KEY = "gatehouse.mode";

export const GROUNDS = {
  profile: ["#e5e8ee", "#0d0f13"],
  terminal: ["#f4eee0", "#0e0905"],
  "ninety-six": ["#008080", "#0a1033"],
} as const;

function isMode(value: unknown): value is Mode {
  return value === "light" || value === "dark" || value === "system";
}

function currentMode(): Mode {
  const value = document.documentElement.dataset.theme;
  return isMode(value) ? value : "light";
}

const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useMode(): Mode {
  return useSyncExternalStore(subscribe, currentMode, () => "light");
}

export function paintBrowserBar(): void {
  const root = document.documentElement;
  const look = root.dataset.look;
  const grounds = look === "terminal" || look === "ninety-six" ? GROUNDS[look] : GROUNDS.profile;
  const mode = currentMode();
  const dark = mode === "dark" || (mode === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", grounds[dark ? 1 : 0]);
}

export function setMode(mode: Mode): void {
  document.documentElement.dataset.theme = mode;
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    // Storage is blocked (a private window): the choice lasts until the page closes.
  }
  paintBrowserBar();
  for (const listener of listeners) listener();
}
