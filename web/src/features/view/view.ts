import { useSyncExternalStore } from "react";

export type View = "cards" | "compact";

const KEY = "gatehouse.view";

function currentView(): View {
  return document.documentElement.dataset.view === "compact" ? "compact" : "cards";
}

const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useView(): View {
  return useSyncExternalStore(subscribe, currentView, () => "cards");
}

export function setView(view: View): void {
  const root = document.documentElement;
  if (view === "compact") root.dataset.view = "compact";
  else delete root.dataset.view;
  try {
    localStorage.setItem(KEY, view);
  } catch {
    // Storage is blocked (a private window): the choice lasts until the page closes.
  }
  for (const listener of listeners) listener();
}
