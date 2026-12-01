const KEY = "gatehouse.owner";

export function hasHint(): boolean {
  try {
    return localStorage.getItem(KEY) !== null;
  } catch {
    return false;
  }
}

export function setHint(): void {
  try {
    localStorage.setItem(KEY, "1");
  } catch {
    // Storage is blocked: the sign-in still runs, but the page won't ask for the owner's cards when it comes back.
  }
}

export function dropHint(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Storage is blocked: there is no hint to drop.
  }
}

export function takeWardError(): string | null {
  const url = new URL(location.href);
  const code = url.searchParams.get("ward_error");
  if (code === null) return null;
  url.searchParams.delete("ward_error");
  url.searchParams.delete("ward_return_to");
  history.replaceState(history.state, "", url);
  return code;
}
