import { OptionBox } from "@/components/Forms/OptionBox";
import { Button } from "@/components/Buttons/Button";

type Scenario<T extends string> = { readonly value: T; readonly label: string };

type Props<T extends string> = {
  scenarios: readonly Scenario<T>[];
  scenario: T;
  onChange: (scenario: T | null) => void;
};

/**
 * Dev-only strip shown while a page's `?mock=<scenario>` is active: makes it
 * obvious the data is fake and lets you flip scenarios. Pages lazy-load it
 * behind the VITE_ENV_MODE check so production never ships it.
 */
export const DevMockBar = <T extends string>({
  scenarios,
  scenario,
  onChange,
}: Props<T>) => (
  <div className="flex flex-wrap items-center justify-between gap-3 bg-neutral-900 px-6 py-2 text-xs text-neutral-200">
    <span className="font-mono uppercase tracking-wider">
      Mock data · {scenario}
    </span>
    <div className="flex items-center gap-2">
      {/* A light scope keeps the picker a white field with dark text on the
          bar in both themes (in dark the bar itself inverts). */}
      <div className="light w-72 text-neutral-900">
        <OptionBox
          options={[...scenarios]}
          value={scenarios.find((s) => s.value === scenario)}
          onSelect={(option) => onChange(option.value)}
          getOptionLabel={(option) => option.label}
          getOptionValue={(option) => option.value}
        />
      </div>
      <Button
        size="small"
        variant="ghost"
        className="text-neutral-200 hover:bg-neutral-800 hover:text-white"
        onClick={() => onChange(null)}
      >
        Exit mock
      </Button>
    </div>
  </div>
);
