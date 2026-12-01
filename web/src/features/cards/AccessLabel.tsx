import type { Access } from "@gatehouse/shared";
import type { ComponentType, SVGProps } from "react";
import { BookIcon, FileIcon, GitHubIcon, GlobeIcon, KeyIcon, LockIcon, UnlockIcon } from "../../components/ui/icons";
import { cn } from "../../lib/cn";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const ICONS: Record<Access, { profile: Icon; ninetySix?: Icon }> = {
  open: { profile: UnlockIcon, ninetySix: GlobeIcon },
  "sign-in": { profile: LockIcon },
  owner: { profile: LockIcon, ninetySix: KeyIcon },
  docs: { profile: FileIcon, ninetySix: BookIcon },
  repo: { profile: GitHubIcon },
};

export function AccessLabel({ access, label }: { access: Access; label: string }) {
  const { profile: ProfileIcon, ninetySix: NinetySixIcon } = ICONS[access];
  return (
    <span
      className={cn(
        "inline-flex h-6 flex-none items-center gap-1 rounded-full border border-line-ui px-2 font-ui text-label font-medium",
        "terminal:h-auto terminal:gap-0 terminal:rounded-none terminal:border-0 terminal:p-0 terminal:leading-[1.6] terminal:lowercase",
        "whitespace-nowrap text-ink-body",
        "ninety-six:h-auto ninety-six:rounded-none ninety-six:border-0 ninety-six:px-2 ninety-six:py-0.5 ninety-six:text-label ninety-six:leading-[1.4] ninety-six:font-bold ninety-six:text-ink ninety-six:shadow-field",
        access === "open" &&
          "border-ok-line text-ok terminal:font-bold ninety-six:bg-ok-face ninety-six:text-on-ok ninety-six:shadow-field-ok",
      )}
    >
      <span aria-hidden="true" className="hidden terminal:inline">
        [
      </span>
      <ProfileIcon className={cn("size-3.25 terminal:hidden", NinetySixIcon && "ninety-six:hidden")} />
      {NinetySixIcon && <NinetySixIcon className="hidden size-3.25 ninety-six:block" />}
      {label}
      <span aria-hidden="true" className="hidden terminal:inline">
        ]
      </span>
    </span>
  );
}
