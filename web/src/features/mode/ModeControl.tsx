import { useEffect, type ReactNode } from "react";
import { MonitorIcon, MoonIcon, SunIcon } from "../../components/ui/icons";
import { RadioGroup } from "../../components/ui/RadioGroup";
import { paintBrowserBar, setMode, useMode, type Mode } from "./mode";

const MODES = [
  { value: "light", label: "Light", icon: <SunIcon /> },
  { value: "dark", label: "Dark", icon: <MoonIcon /> },
  { value: "system", label: "System", icon: <MonitorIcon /> },
] as const satisfies readonly { value: Mode; label: string; icon: ReactNode }[];

export function ModeControl() {
  const mode = useMode();

  useEffect(() => {
    if (mode !== "system") return undefined;
    const query = matchMedia("(prefers-color-scheme: dark)");
    query.addEventListener("change", paintBrowserBar);
    return () => {
      query.removeEventListener("change", paintBrowserBar);
    };
  }, [mode]);

  return (
    <RadioGroup
      label="Mode"
      look="track"
      setting="mode"
      options={MODES}
      value={mode}
      onValueChange={setMode}
      className="hidden scripted:inline-flex"
    />
  );
}
