import type { OwnerCard } from "@gatehouse/shared";
import { useEffect, useState, useSyncExternalStore } from "react";
import { dropHint, hasHint, setHint, takeWardError } from "./hint";

export type OwnerStatus =
  "visitor" | "starting" | "checking" | "waking" | "owner" | "not-owner" | "failed" | "signing-out";

export type OwnerNotice = "refused" | "cancelled" | "unreachable" | "signed-out" | "sign-out-failed";

interface OwnerState {
  status: OwnerStatus;
  notice: OwnerNotice | null;
  cards: readonly OwnerCard[];
  returned: boolean;
}

export interface OwnerPart extends OwnerState {
  signIn: () => void;
  signOut: () => void;
  retry: () => void;
}

const VISITOR: OwnerState = { status: "visitor", notice: null, cards: [], returned: false };

const WAKING_AFTER_MS = 1000;
const GIVE_UP_AFTER_MS = 30_000;

const UNREACHABLE = new Set(["ward_unavailable", "ward_misconfigured"]);

const CANCELLED = "cancelled";

const loadApi = () => import("./api");

function createOwnerStore() {
  let state = VISITOR;
  let resumed = false;
  const listeners = new Set<() => void>();

  const set = (next: Partial<OwnerState>) => {
    state = { ...state, ...next };
    for (const listener of listeners) listener();
  };

  const load = async () => {
    set({ status: "checking", notice: null });
    const waking = setTimeout(() => {
      if (state.status === "checking") set({ status: "waking" });
    }, WAKING_AFTER_MS);
    const result = await loadApi()
      .then((api) => api.fetchOwnerCards(GIVE_UP_AFTER_MS))
      .catch(() => ({ kind: "failed" }) as const);
    clearTimeout(waking);
    if (result.kind === "cards") set({ status: "owner", cards: result.cards });
    else if (result.kind === "not-owner") set({ status: "not-owner" });
    else if (result.kind === "failed") set({ status: "failed" });
    else if (result.reason !== undefined && UNREACHABLE.has(result.reason)) {
      set({ status: "failed", notice: "unreachable" });
    } else {
      dropHint();
      set({ status: "visitor" });
    }
  };

  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    get: () => state,

    resume() {
      if (resumed) return;
      resumed = true;
      addEventListener("pageshow", (event) => {
        if (!event.persisted || state.status !== "starting") return;
        dropHint();
        set({ status: "visitor" });
      });
      const code = takeWardError();
      if (code === CANCELLED) {
        dropHint();
        set({ notice: "cancelled" });
      } else if (code !== null) {
        dropHint();
        set({ notice: UNREACHABLE.has(code) ? "unreachable" : "refused", returned: true });
      } else if (hasHint()) {
        void load();
      }
    },

    signIn() {
      if (state.status !== "visitor") return;
      set({ status: "starting", notice: null });
      setHint();
      void loadApi()
        .then((api) => api.startSignIn())
        .catch(() => null)
        .then((url) => {
          if (url === null) {
            dropHint();
            set({ status: "visitor", notice: "unreachable" });
          } else {
            location.assign(url);
          }
        });
    },

    signOut() {
      const before = state.status;
      if (before !== "owner" && before !== "not-owner" && before !== "failed") return;
      set({ status: "signing-out", notice: null });
      void loadApi()
        .then((api) => api.signOut())
        .catch(() => false)
        .then((done) => {
          if (!done) {
            set({ status: before, notice: "sign-out-failed" });
            return;
          }
          dropHint();
          set({ status: "visitor", notice: "signed-out", cards: [] });
        });
    },

    retry() {
      if (state.status === "failed") void load();
    },
  };
}

const visitor = () => VISITOR;

export function useOwnerPart(): OwnerPart {
  const [store] = useState(createOwnerStore);
  const state = useSyncExternalStore(store.subscribe, store.get, visitor);
  useEffect(() => {
    store.resume();
  }, [store]);
  return { ...state, signIn: store.signIn, signOut: store.signOut, retry: store.retry };
}
