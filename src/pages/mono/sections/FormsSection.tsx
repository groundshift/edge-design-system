import { useState } from "react";
import type { IconEnum } from "@/components/Icon/viewModel";
import { InputField } from "@/components/Forms/InputField";
import { TextArea } from "@/components/Forms/TextArea";
import { Checkbox } from "@/components/Forms/Checkbox";
import { Flag } from "@/components/Flag";
import { OptionBox } from "@/components/Forms/OptionBox";
import { PasswordField } from "@/components/Forms/PasswordField";
import FormRow from "@/components/Forms/FormRow";
import { FormError } from "@/components/FormError";
import {
  SelectChip,
  type SelectChipOption,
} from "@/components/Forms/SelectChip";
import { InlineTitleInput } from "@/components/Forms/InlineTitleInput";
import { Group, Section, Specimen } from "../components/Section";

type SiteOption = { id: string; name: string; icon: IconEnum };

const SITES: SiteOption[] = [
  { id: "1", name: "Bangkok HQ", icon: "office" },
  { id: "2", name: "Rayong Plant", icon: "factory" },
  { id: "3", name: "Chonburi Warehouse", icon: "warehouse" },
  { id: "4", name: "Ayutthaya Campus", icon: "campus" },
  { id: "5", name: "Chiang Mai Branch", icon: "branch-store" },
  {
    id: "6",
    name: "A site with a very long name that should truncate cleanly",
    icon: "sites",
  },
];

const W = "w-72";

const COUNTRIES = [
  { code: "TH", name: "Thailand" },
  { code: "VN", name: "Vietnam" },
  { code: "JP", name: "Japan" },
  { code: "DE", name: "Germany" },
];

const CountrySelect = () => {
  const [value, setValue] = useState(COUNTRIES[0]);
  return (
    <OptionBox
      label="Country"
      options={COUNTRIES}
      value={value}
      onSelect={setValue}
      getOptionLabel={(o) => o.name}
      getOptionValue={(o) => o.code}
      getOptionLeading={(o) => <Flag code={o.code} />}
      enableSearch
    />
  );
};

const Select = (props: {
  label?: string;
  initial?: SiteOption;
  icons?: boolean;
  search?: boolean;
  disabled?: boolean;
  error?: string;
  caption?: string;
}) => {
  const [value, setValue] = useState<SiteOption | undefined>(props.initial);
  return (
    <OptionBox
      options={SITES}
      value={value}
      onSelect={setValue}
      getOptionLabel={(o) => o.name}
      getOptionValue={(o) => o.id}
      getOptionIcon={props.icons ? (o) => o.icon : undefined}
      label={props.label}
      caption={props.caption}
      placeholder="Select a site"
      enableSearch={props.search}
      disabled={props.disabled}
      error={props.error}
    />
  );
};

const CHIP_SITES: SelectChipOption[] = [
  { label: "Rayong Plant", value: "rayong" },
  { label: "Chonburi Warehouse", value: "chonburi" },
  { label: "Bangkok HQ", value: "bkk" },
];

/** A SelectChip that keeps its pick (it's controlled by selectedId). */
const Chip = (props: {
  label?: string;
  initial?: string;
  icon?: IconEnum;
  placeholder?: string;
  enableSearch?: boolean;
}) => {
  const [selected, setSelected] = useState(props.initial);
  return (
    <SelectChip
      label={props.label}
      icon={props.icon ?? "sites"}
      options={CHIP_SITES}
      selectedId={selected}
      onSelect={(option) => setSelected(option.value)}
      placeholder={props.placeholder}
      enableSearch={props.enableSearch}
    />
  );
};

const TitleDemo = () => {
  const [title, setTitle] = useState("Q3 savings plan");
  return (
    <InlineTitleInput value={title} onSave={setTitle} aria-label="Plan name" />
  );
};

export const FormsSection = () => {
  const [checks, setChecks] = useState({ a: false, b: true, c: true });
  const [typed, setTyped] = useState("Rayong Plant");

  return (
    <Section
      id="forms"
      title="Forms"
      props="InputField · TextArea · Checkbox · OptionBox · FormRow · SelectChip · InlineTitleInput · FormError"
    >
      <Group title="InputField">
        <Specimen label="empty" className={W}>
          <div className="w-full">
            <InputField />
          </div>
        </Specimen>
        <Specimen label="placeholder" className={W}>
          <div className="w-full">
            <InputField placeholder="Search sites" />
          </div>
        </Specimen>
        <Specimen label="filled (controlled)" className={W}>
          <div className="w-full">
            <InputField
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
            />
          </div>
        </Specimen>
        <Specimen label="label + caption" className={W}>
          <div className="w-full">
            <InputField
              label="Site name"
              caption="Shown on reports and dashboards."
              placeholder="e.g. Rayong Plant"
            />
          </div>
        </Specimen>
        <Specimen label='icon="search"' className={W}>
          <div className="w-full">
            <InputField icon="search" placeholder="Search" />
          </div>
        </Specimen>
        <Specimen label='size="large"' className={W}>
          <div className="w-full">
            <InputField
              size="large"
              label="Organization"
              placeholder="Groundshift"
            />
          </div>
        </Specimen>
        <Specimen label="error" className={W}>
          <div className="w-full">
            <InputField
              label="Email"
              defaultValue="name@"
              error="Enter a valid email address."
            />
          </div>
        </Specimen>
        <Specimen label="disabled" className={W}>
          <div className="w-full">
            <InputField label="Org ID" defaultValue="org_8f2a91" disabled />
          </div>
        </Specimen>
        <Specimen label="readOnly" className={W}>
          <div className="w-full">
            <InputField label="Created" defaultValue="Oct 16, 2026" readOnly />
          </div>
        </Specimen>
        <Specimen label='type="password"' className={W}>
          <div className="w-full">
            <InputField
              label="Password"
              type="password"
              defaultValue="hunter22"
            />
          </div>
        </Specimen>
        <Specimen label='type="number"' className={W}>
          <div className="w-full">
            <InputField
              label="Capacity (kVAR)"
              type="number"
              defaultValue={250}
              className={{ input: "font-mono" }}
            />
          </div>
        </Specimen>
        <Specimen label='suffix="kVAR"' className={W}>
          <div className="w-full">
            <InputField
              label="Capacitor bank"
              type="number"
              defaultValue={320}
              suffix="kVAR"
              className={{ input: "font-mono" }}
            />
          </div>
        </Specimen>
        <Specimen label="suffix + error" className={W}>
          <div className="w-full">
            <InputField
              label="Capacitor bank"
              type="number"
              suffix="kVAR"
              error="Enter a value above 0."
            />
          </div>
        </Specimen>
        <Specimen label="PasswordField (Show / Hide)" className={W}>
          <div className="w-full">
            <PasswordField
              label="Password"
              defaultValue="correct-horse"
              caption="At least 8 characters."
            />
          </div>
        </Specimen>
      </Group>

      <Group title="TextArea">
        <Specimen label="placeholder" className={W}>
          <div className="w-full">
            <TextArea placeholder="Add a note for your team" />
          </div>
        </Specimen>
        <Specimen label="label + caption + filled" className={W}>
          <div className="w-full">
            <TextArea
              label="Description"
              caption="Optional. Visible to everyone in the org."
              defaultValue="Replace the steam trap on line 2 before the dry season."
            />
          </div>
        </Specimen>
        <Specimen label="mono" className={W}>
          <div className="w-full">
            <TextArea
              label="Payload"
              mono
              rows={5}
              defaultValue={'{\n  "kwh": 412.6,\n  "site": "rayong"\n}'}
            />
          </div>
        </Specimen>
        <Specimen label="error" className={W}>
          <div className="w-full">
            <TextArea label="Reason" error="A reason is required." />
          </div>
        </Specimen>
        <Specimen label="disabled" className={W}>
          <div className="w-full">
            <TextArea
              label="Locked note"
              defaultValue="Approved by finance."
              disabled
            />
          </div>
        </Specimen>
      </Group>

      <Group
        title="Checkbox"
        note="No indeterminate prop here; see DataTable's header for tri-state"
      >
        <Specimen label="unchecked">
          <Checkbox
            checked={checks.a}
            onChange={(v) => setChecks({ ...checks, a: v })}
          />
        </Specimen>
        <Specimen label="checked">
          <Checkbox
            checked={checks.b}
            onChange={(v) => setChecks({ ...checks, b: v })}
          />
        </Specimen>
        <Specimen label="with label">
          <Checkbox
            checked={checks.c}
            onChange={(v) => setChecks({ ...checks, c: v })}
            label="Email me when a plan is deployed"
          />
        </Specimen>
        <Specimen label="disabled · unchecked">
          <Checkbox
            checked={false}
            onChange={() => {}}
            disabled
            label="Unavailable"
          />
        </Specimen>
        <Specimen label="disabled · checked">
          <Checkbox checked onChange={() => {}} disabled label="Required" />
        </Specimen>
      </Group>

      <Group
        title="OptionBox (select)"
        note="Click or ↓ to open; ↑ ↓ / Home / End to move, Enter to pick, Esc to close"
      >
        <Specimen label="placeholder" className={W}>
          <div className="w-full">
            <Select />
          </div>
        </Specimen>
        <Specimen label="selected + label" className={W}>
          <div className="w-full">
            <Select label="Site" initial={SITES[1]} />
          </div>
        </Specimen>
        <Specimen label="getOptionIcon" className={W}>
          <div className="w-full">
            <Select label="Site" initial={SITES[0]} icons />
          </div>
        </Specimen>
        <Specimen label="enableSearch" className={W}>
          <div className="w-full">
            <Select label="Site" icons search caption="Type to filter." />
          </div>
        </Specimen>
        <Specimen label="getOptionLeading (Flag)" className={W}>
          <div className="w-full">
            <CountrySelect />
          </div>
        </Specimen>
        <Specimen label="long value (truncates)" className={W}>
          <div className="w-full">
            <Select label="Site" initial={SITES[5]} icons />
          </div>
        </Specimen>
        <Specimen label="error" className={W}>
          <div className="w-full">
            <Select label="Site" error="Pick a site." />
          </div>
        </Specimen>
        <Specimen label="disabled" className={W}>
          <div className="w-full">
            <Select label="Site" initial={SITES[2]} disabled />
          </div>
        </Specimen>
      </Group>

      <Group
        title="FormRow"
        className="w-full flex-col flex-nowrap items-stretch"
      >
        <ul className="w-full max-w-2xl divide-y divide-neutral-200 border border-neutral-200">
          <FormRow label="Organization name">
            <InputField defaultValue="Groundshift" />
          </FormRow>
          <FormRow
            label="Default site"
            description="Used when an upload doesn't name one."
          >
            <Select initial={SITES[1]} icons />
          </FormRow>
          <FormRow
            label="Reporting currency"
            description="Wide control"
            formWidth="w-80"
          >
            <InputField defaultValue="THB" className={{ input: "font-mono" }} />
          </FormRow>
        </ul>
      </Group>

      <Group
        title="SelectChip"
        note="Inline select for label / value rows: hairline on hover, ink when open, no chevron; ↑ ↓ open and move, Enter picks"
      >
        <Specimen label="icon + value">
          <Chip initial="rayong" />
        </Specimen>
        <Specimen label="placeholder">
          <Chip placeholder="Select site" />
        </Specimen>
        <Specimen label="enableSearch">
          <Chip initial="bkk" enableSearch />
        </Specimen>
        <Specimen label="readOnly">
          <SelectChip readOnly icon="source-type" value="Grid electricity" />
        </Specimen>
        <Specimen label="label (96px) · rows like the chat results">
          <div className="flex flex-col">
            <Chip label="Site" initial="rayong" />
            <Chip label="Asset" icon="assets" placeholder="Select asset" />
            <Chip label="Department" icon="departments" initial="chonburi" />
          </div>
        </Specimen>
      </Group>

      <Group
        title="InlineTitleInput"
        note="Ghost title for FocusHeader pages: saves on Enter or blur (trimmed), Esc and blank revert"
      >
        <Specimen label="value + onSave">
          <TitleDemo />
        </Specimen>
      </Group>

      <Group
        title="FormError"
        className="w-full max-w-md flex-col flex-nowrap items-stretch"
      >
        <FormError message="We couldn't save this site. The name is already used in this organization." />
      </Group>
    </Section>
  );
};
