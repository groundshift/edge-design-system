import { InlineTitleInput } from "@/components/Forms/InlineTitleInput";
import { useState } from "react";
import { Avatar } from "@/components/Avatar";
import { Menu, type MenuItemDef } from "@/components/Menu";
import { Kbd } from "@/components/Kbd";
import { Logo } from "@/components/Logo";
import { Tabs } from "@/components/Tabs";
import { FocusHeader } from "@/components/FocusHeader";
import LoadingScreen from "@/components/LoadingScreen";
import { Button } from "@/components/Buttons/Button";
import { BaseBadge } from "@/components/BaseBadge";
import { Toast } from "@/components/Toast";
import Icon from "@/components/Icon";
import GS_MARK from "@/assets/logos/gs-icon-black.svg?url";
import { NavItem } from "@/components/NavItem";
import { Group, Section, Specimen } from "../components/Section";

const SIZES = ["small", "medium", "large"] as const;

const note = (title: string) => () => Toast({ title, type: "info" });

const ORG_ITEMS: MenuItemDef[] = [
  { type: "label", label: "Organizations" },
  { label: "Groundshift", checked: true, onSelect: note("Groundshift") },
  { label: "Armageddon Foods · Rayong", onSelect: note("Armageddon Foods") },
  {
    label: "Meridian Castings",
    onSelect: note("Meridian Castings"),
  },
];

const PROFILE_ITEMS: MenuItemDef[] = [
  { label: "Settings", icon: "settings", onSelect: note("Settings") },
  {
    label: "Feedback to Groundshift",
    icon: "report",
    external: true,
    onSelect: note("Feedback"),
  },
  { type: "separator" },
  { label: "Log out", icon: "logout", danger: true, onSelect: note("Log out") },
];

const FULL_ITEMS: MenuItemDef[] = [
  { label: "Open", icon: "arrow-forward", onSelect: note("Open") },
  { label: "Rename", icon: "rename", onSelect: note("Rename") },
  {
    type: "sub",
    label: "Move to",
    icon: "move-to",
    items: [
      { label: "Bangkok HQ", icon: "office", onSelect: note("Bangkok HQ") },
      { label: "Rayong Plant", icon: "factory", onSelect: note("Rayong") },
    ],
  },
  {
    label: "Export (soon)",
    icon: "upload-file",
    onSelect: () => {},
    disabled: true,
  },
  { type: "separator" },
  { label: "Delete", icon: "delete", danger: true, onSelect: note("Delete") },
];

const LoadingDemo = ({ silhouette }: { silhouette?: boolean }) => {
  const [on, setOn] = useState(false);
  const show = () => {
    setOn(true);
    setTimeout(() => setOn(false), 1800);
  };
  return (
    <>
      <Button variant="outline" onClick={show}>
        {silhouette ? "Show overlay (1.8s)" : "Show screen (1.8s)"}
      </Button>
      {on && <LoadingScreen silhouette={silhouette} />}
    </>
  );
};

const ShellTitle = () => {
  const [title, setTitle] = useState("Rayong energy flow");
  return (
    <InlineTitleInput
      value={title}
      onSave={setTitle}
      aria-label="Workflow name"
    />
  );
};

export const ShellSection = () => (
  <Section
    id="shell"
    title="Shell · Logo · Avatar · Tabs · Menu · Kbd · FocusHeader · LoadingScreen"
    props="Avatar size × variant × imgUrl · Menu items (label, check, sub, disabled, danger, external) · NavItem collapsed × active"
  >
    <Group
      title="Logo"
      note="Both versions render; CSS shows the one for the theme (dark:hidden / hidden dark:block)"
    >
      <Specimen label='variant="wordmark" · h-3.5'>
        <Logo variant="wordmark" className="h-3.5 w-auto" />
      </Specimen>
      <Specimen label='variant="mark" · h-6'>
        <Logo variant="mark" className="h-6 w-6" />
      </Specimen>
      <Specimen label='variant="mark" · h-10 (loading)'>
        <Logo variant="mark" className="h-10 w-10" />
      </Specimen>
    </Group>

    <Group
      title="Avatar"
      note="Circle: the one exception to radius 0 (data-round)"
    >
      {SIZES.map((size) => (
        <Specimen key={size} label={`size="${size}"`}>
          <Avatar fullName="Alex Morgan" size={size} />
        </Specimen>
      ))}
      {SIZES.map((size) => (
        <Specimen key={`${size}-ink`} label={`${size} · variant="ink"`}>
          <Avatar fullName="Alex Morgan" size={size} variant="ink" />
        </Specimen>
      ))}
      <Specimen label="imgUrl">
        <Avatar fullName="Groundshift" imgUrl={GS_MARK} />
      </Specimen>
      <Specimen label="one-word name">
        <Avatar fullName="Groundshift" />
      </Specimen>
    </Group>

    <Group
      title="NavItem"
      note="Expanded rows; collapsed = 32px squares = medium Avatar"
    >
      <Specimen label="expanded · default" className="w-56">
        <NavItem
          to="#shell"
          icon="workflows"
          label="Workflows"
          collapsed={false}
        />
      </Specimen>
      <Specimen label="expanded · active" className="w-56">
        <NavItem
          to="#shell"
          icon="workflows"
          label="Workflows"
          collapsed={false}
          active
        />
      </Specimen>
      <Specimen label="expanded · external" className="w-56">
        <NavItem
          to="#shell"
          icon="report"
          label="Feedback"
          collapsed={false}
          external
        />
      </Specimen>
      <Specimen label="collapsed · default / active / + Avatar">
        <div className="flex items-center gap-1 border border-neutral-200 p-2">
          <NavItem to="#shell" icon="home" label="Home" collapsed />
          <NavItem
            to="#shell"
            icon="resources"
            label="Resources"
            collapsed
            active
          />
          <Avatar fullName="Alex Morgan" />
        </div>
      </Specimen>
    </Group>

    <Group
      title="Tabs"
      note="Route tabs; the active one matches the current path"
      className="w-full flex-col flex-nowrap items-stretch"
    >
      <Specimen
        label="icon + count · first tab active (this page)"
        className="items-stretch"
      >
        <Tabs
          items={[
            { label: "Sites", to: "/mono", icon: "sites", count: 5 },
            {
              label: "Assets",
              to: "/mono#assets",
              icon: "assets",
              count: 12,
            },
            {
              label: "Departments",
              to: "/mono#departments",
              icon: "departments",
              count: 3,
            },
          ]}
        />
      </Specimen>
      <Specimen label="text only · no counts" className="items-stretch">
        <Tabs
          items={[
            { label: "Overview", to: "/mono" },
            { label: "Activity", to: "/mono#activity" },
            { label: "Settings", to: "/mono#settings" },
          ]}
        />
      </Specimen>
    </Group>

    <Group title="Menu (click to open)">
      <Specimen label="OrgSwitcher: label + checked">
        <Menu
          items={ORG_ITEMS}
          className="w-[260px]"
          trigger={
            <button
              type="button"
              className="flex items-center gap-1.5 px-2 py-1 font-display text-[15px] font-medium hover:bg-neutral-100 data-[state=open]:bg-neutral-100"
            >
              Groundshift
              <Icon icon="unfold-more" className="h-4 w-4 text-neutral-500" />
            </button>
          }
        />
      </Specimen>
      <Specimen label="ProfileMenu: header + external + danger">
        <Menu
          items={PROFILE_ITEMS}
          className="w-[240px]"
          header={
            <div className="leading-tight">
              <p className="text-sm font-medium text-neutral-900">
                Alex Morgan
              </p>
              <p className="text-xs text-neutral-500">
                alex@example.com · Org admin
              </p>
            </div>
          }
          trigger={
            <button type="button" aria-label="Account menu">
              <Avatar fullName="Alex Morgan" />
            </button>
          }
        />
      </Specimen>
      <Specimen label="footer (version line, click copies)">
        <Menu
          items={PROFILE_ITEMS}
          className="w-[240px]"
          footer={{
            label: (
              <>
                <span className="min-w-0 flex-1 truncate">
                  Groundshift v1.0.0
                </span>
                <span>e4f5a6b</span>
              </>
            ),
            onSelect: () => {},
          }}
          trigger={<Button variant="tertiary">With footer</Button>}
        />
      </Specimen>
      <Specimen label="icons · sub · disabled · separator · danger">
        <Menu
          items={FULL_ITEMS}
          trigger={
            <Button variant="outline" rightIcon="unfold-more">
              Actions
            </Button>
          }
        />
      </Specimen>
      <Specimen label='side="right" align="end"'>
        <Menu
          side="right"
          align="end"
          items={PROFILE_ITEMS}
          trigger={<Button variant="tertiary">Opens right</Button>}
        />
      </Specimen>
    </Group>

    <Group title="Kbd">
      <Specimen label="⌘ K">
        <span className="flex gap-1">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </span>
      </Specimen>
      <Specimen label='variant="inverse" · on an ink button'>
        <Button leftIcon="add">
          Create site
          <Kbd variant="inverse" className="ml-1">
            C
          </Kbd>
        </Button>
      </Specimen>
      <Specimen label="Esc / Enter / ↑ ↓">
        <span className="flex gap-1">
          <Kbd>Esc</Kbd>
          <Kbd>Enter</Kbd>
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd>
        </span>
      </Specimen>
    </Group>

    <Group
      title="FocusHeader"
      className="w-full flex-col flex-nowrap items-stretch"
    >
      <Specimen
        label="onBack + title"
        className="items-stretch border border-neutral-200"
      >
        <FocusHeader title="Q3 savings plan" onBack={note("Back")} />
      </Specimen>
      <Specimen
        label="+ meta (badge) + actions"
        className="items-stretch border border-neutral-200"
      >
        <FocusHeader
          title="Q3 savings plan"
          onBack={note("Back")}
          backLabel="Back to Actions"
          meta={<BaseBadge variant="warning" text="Needs input" />}
          actions={
            <>
              <Button variant="outline" size="small">
                Share
              </Button>
              <Button size="small">Deploy plan</Button>
            </>
          }
        />
      </Specimen>
      <Specimen
        label="title = InlineTitleInput (rename in place)"
        className="items-stretch border border-neutral-200"
      >
        <FocusHeader
          title={<ShellTitle />}
          onBack={note("Back")}
          meta={<BaseBadge variant="default" text="Draft" />}
          actions={<Button size="small">Activate</Button>}
        />
      </Specimen>
      <Specimen
        label="no back · long title (truncates)"
        className="items-stretch border border-neutral-200"
      >
        <FocusHeader
          title="Boiler efficiency workflow for Rayong Plant line 2 and the cold storage compressors"
          actions={<Button size="small">Save</Button>}
        />
      </Specimen>
    </Group>

    <Group title="LoadingScreen" note="Full screen; shows for 1.8s">
      <Specimen label="default (white)">
        <LoadingDemo />
      </Specimen>
      <Specimen label="silhouette (overlay)">
        <LoadingDemo silhouette />
      </Specimen>
    </Group>
  </Section>
);
