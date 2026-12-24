export const DEV_ORIGIN = "https://example.org";

export function gatehouseOrigin(building: boolean): string {
  const value = process.env.GATEHOUSE_ORIGIN?.trim() || undefined;
  if (value === undefined) {
    if (building) {
      throw new Error("GATEHOUSE_ORIGIN is not set: the build needs the domain's origin, such as https://example.org.");
    }
    return DEV_ORIGIN;
  }
  if (!URL.canParse(value) || new URL(value).origin !== value) {
    throw new Error("GATEHOUSE_ORIGIN must be a bare origin such as https://example.org: no path, no trailing slash.");
  }
  return value;
}
