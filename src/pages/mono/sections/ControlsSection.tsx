import { useState } from "react";
import { Toggle } from "@/components/Toggle";
import { SwitchTab, type SwitchTabOption } from "@/components/SwitchTab";
import { DatePicker } from "@/components/DatePicker";
import { Group, Section, Specimen } from "../components/Section";

const TABS: Record<string, SwitchTabOption[]> = {
  "2 options": [
    { value: "cost", label: "Cost" },
    { value: "carbon", label: "Carbon" },
  ],
  "3 options": [
    { value: "d", label: "Day" },
    { value: "w", label: "Week" },
    { value: "m", label: "Month" },
  ],
  "icons (tooltip)": [
    { value: "role", label: "Role", icon: "circle", tooltip: "Role" },
    { value: "allow", label: "Allow", icon: "check", tooltip: "Allow" },
    { value: "deny", label: "Deny", icon: "close", tooltip: "Deny" },
  ],
  "5 options": [
    { value: "1h", label: "1h" },
    { value: "6h", label: "6h" },
    { value: "24h", label: "24h" },
    { value: "7d", label: "7d" },
    { value: "30d", label: "30d" },
  ],
};

const Tabs = ({ options }: { options: SwitchTabOption[] }) => {
  const [value, setValue] = useState(options[0].value);
  return <SwitchTab options={options} value={value} onChange={setValue} />;
};

const today = new Date();
const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

const Picker = (props: {
  initial?: Date | null;
  icon?: boolean;
  disabled?: Parameters<typeof DatePicker>[0]["disabled"];
  placeholder?: string;
}) => {
  const [value, setValue] = useState<Date | null>(props.initial ?? null);
  return (
    <DatePicker
      value={value}
      onChange={setValue}
      placeholder={props.placeholder ?? "Pick a date"}
      icon={props.icon ? "calendar" : undefined}
      disabled={props.disabled}
    />
  );
};

export const ControlsSection = () => {
  const [on, setOn] = useState(true);
  const [off, setOff] = useState(false);

  return (
    <Section
      id="controls"
      title="Toggle · SwitchTab · DatePicker"
      props="checked · disabled · options · value · icon · disabled dates"
    >
      <Group title="Toggle">
        <Specimen label="off">
          <Toggle checked={off} onChange={setOff} />
        </Specimen>
        <Specimen label="on">
          <Toggle checked={on} onChange={setOn} />
        </Specimen>
        <Specimen label="disabled · off">
          <Toggle checked={false} onChange={() => {}} disabled />
        </Specimen>
        <Specimen label="disabled · on">
          <Toggle checked onChange={() => {}} disabled />
        </Specimen>
        <Specimen label="with label (composed)">
          <label className="flex cursor-pointer items-center gap-3 text-sm text-neutral-700">
            <Toggle checked={on} onChange={setOn} />
            Auto-renew subscription
          </label>
        </Specimen>
      </Group>

      <Group title="SwitchTab" note="One size; options carry text only">
        {Object.entries(TABS).map(([name, options]) => (
          <Specimen key={name} label={name}>
            <Tabs options={options} />
          </Specimen>
        ))}
      </Group>

      <Group title="DatePicker" note="Single date; click to open">
        <Specimen label="placeholder">
          <Picker />
        </Specimen>
        <Specimen label='icon="calendar"'>
          <Picker icon />
        </Specimen>
        <Specimen label="selected (today)">
          <Picker icon initial={today} />
        </Specimen>
        <Specimen label="disabled: future dates">
          <Picker icon placeholder="Report date" disabled={{ after: today }} />
        </Specimen>
        <Specimen label="disabled: past dates">
          <Picker icon placeholder="Start date" disabled={{ before: today }} />
        </Specimen>
        <Specimen label="disabled: weekends + next 3 days">
          <Picker
            icon
            placeholder="Site visit"
            disabled={[
              { dayOfWeek: [0, 6] },
              { from: today, to: addDays(today, 3) },
            ]}
          />
        </Specimen>
      </Group>
    </Section>
  );
};
