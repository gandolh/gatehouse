import { useSyncExternalStore } from "react";
import { paintBrowserBar } from "../mode";

export type Look = "profile" | "terminal" | "ninety-six";

const KEY = "gatehouse.look";

function isLook(value: unknown): value is Look {
  return value === "profile" || value === "terminal" || value === "ninety-six";
}

function currentLook(): Look {
  const value = document.documentElement.dataset.look;
  return isLook(value) ? value : "profile";
}

const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useLook(): Look {
  return useSyncExternalStore(subscribe, currentLook, () => "profile");
}

export function setLook(look: Look): void {
  document.documentElement.dataset.look = look;
  try {
    localStorage.setItem(KEY, look);
  } catch {
    // Storage is blocked (a private window): the choice lasts until the page closes.
  }
  paintBrowserBar();
  for (const listener of listeners) listener();
}
