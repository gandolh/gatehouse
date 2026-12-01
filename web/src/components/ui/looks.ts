export const pageWidth = "mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8 terminal:lg:px-6 ninety-six:lg:px-6";

const buttonBase = [
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-control border px-4 font-ui text-control font-medium",
  "whitespace-nowrap no-underline select-none sm:min-h-9.5 sm:pointer-coarse:min-h-11",
  "motion-safe:transition-colors motion-safe:duration-120",
  "ninety-six:border-0 ninety-six:shadow-raised ninety-six:active:shadow-sunken",
  "terminal:sm:not-pointer-coarse:compact:min-h-9",
  "ninety-six:sm:compact:text-[0.875rem] ninety-six:sm:not-pointer-coarse:compact:min-h-8.5",
].join(" ");

const buttonLooks = {
  primary:
    "border-button bg-button text-on-button hover:brightness-118 terminal:font-[600] terminal:hover:underline ninety-six:font-bold",
  secondary:
    "border-line-ui bg-transparent text-ink hover:bg-surface-2 active:bg-line ninety-six:bg-face ninety-six:font-normal ninety-six:active:bg-surface-2",
  quiet:
    "ms-auto border-transparent px-3 text-ink-body hover:border-line hover:bg-surface-2 active:bg-line ninety-six:bg-face ninety-six:ms-0 ninety-six:font-normal ninety-six:px-3.5 ninety-six:aria-expanded:bg-surface-2 ninety-six:aria-expanded:shadow-sunken ninety-six:active:bg-surface-2",
} as const;

export function button(look: keyof typeof buttonLooks): string {
  return `${buttonBase} ${buttonLooks[look]}`;
}
