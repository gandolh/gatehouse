import { ownerCardsSchema, wardStartSchema, type OwnerCard } from "@gatehouse/shared";
import { ApiError, apiJson, apiNoContent } from "../../lib/api";

const API = "/gatehouse-api";

export type CardsResult =
  | { kind: "cards"; cards: OwnerCard[] }
  | { kind: "signed-out"; reason: string | undefined }
  | { kind: "not-owner" }
  | { kind: "failed" };

export async function startSignIn(): Promise<string | null> {
  try {
    const { url } = await apiJson(`${API}/auth/ward/start`, wardStartSchema, { method: "POST" });
    return url;
  } catch {
    return null;
  }
}

export async function fetchOwnerCards(timeout: number): Promise<CardsResult> {
  try {
    const { cards } = await apiJson(`${API}/v1/owner/cards`, ownerCardsSchema, {
      signal: AbortSignal.timeout(timeout),
    });
    return { kind: "cards", cards };
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return { kind: "signed-out", reason: error.reason };
    if (error instanceof ApiError && error.status === 403) return { kind: "not-owner" };
    return { kind: "failed" };
  }
}

export async function signOut(): Promise<boolean> {
  try {
    await apiNoContent(`${API}/auth/logout`, { method: "POST" });
    return true;
  } catch {
    return false;
  }
}
