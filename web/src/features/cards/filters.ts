import type { Access } from "@gatehouse/shared";

export type Filter = "all" | "open" | "sign-in";

const SHOWN: Record<Exclude<Filter, "all">, readonly Access[]> = {
  open: ["open", "docs", "repo"],
  "sign-in": ["sign-in", "owner"],
};

export function shows(filter: Filter, access: Access): boolean {
  return filter === "all" || SHOWN[filter].includes(access);
}
