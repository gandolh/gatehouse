import { RadioGroup } from "../../components/ui/RadioGroup";
import { setLook, useLook, type Look } from "./look";

const LOOKS = [
  { value: "profile", label: "Profile" },
  { value: "terminal", label: "Terminal" },
  { value: "ninety-six", label: "Ninety-six" },
] as const satisfies readonly { value: Look; label: string }[];

export function LookSwitcher() {
  const look = useLook();
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span aria-hidden="true" className="font-ui text-control text-ink-muted">
        Look
      </span>
      <RadioGroup label="Look" look="row" setting="look" options={LOOKS} value={look} onValueChange={setLook} />
    </div>
  );
}
