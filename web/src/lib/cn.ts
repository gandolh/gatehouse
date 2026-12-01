import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["wordmark", "section", "lead", "lead-phone", "name", "body", "sub", "control", "fact", "label", "code"],
      radius: ["control", "card", "picture", "track", "segment"],
      shadow: ["card", "hard", "raised", "sunken", "panel", "field", "field-ok"],
      tracking: ["wordmark", "section", "name"],
      font: ["ui", "display"],
      "font-weight": ["normal", "medium", "strong", "bold"],
      breakpoint: ["sm", "md", "lg", "xl"],
      container: ["page", "measure", "prose"],
    },
    classGroups: {
      z: [{ z: ["sticky", "skip"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
