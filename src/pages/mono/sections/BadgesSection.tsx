import { BaseBadge, type BadgeVariant } from "@/components/BaseBadge";
import { BaseChip, type BaseChipProps } from "@/components/BaseChip";
import type { IconEnum } from "@/components/Icon/viewModel";
import { Group, Section, Specimen } from "../components/Section";

// Each product area maps its own statuses to a badge variant like this.
type StatusBadge = { text: string; variant: BadgeVariant };
const WORKFLOW_BADGES: StatusBadge[] = [
  { text: "Active", variant: "success" },
  { text: "Draft", variant: "default" },
  { text: "Archived", variant: "faded" },
];
const PLAN_BADGES: StatusBadge[] = [
  { text: "Deployed", variant: "success" },
  { text: "Draft", variant: "default" },
  { text: "Archived", variant: "faded" },
];
const CHAT_BADGES: StatusBadge[] = [
  { text: "Working", variant: "warning" },
  { text: "Review", variant: "success" },
  { text: "Saved", variant: "default" },
  { text: "Failed", variant: "error" },
  { text: "Stopped", variant: "faded" },
];
const SUBSCRIPTION_BADGES: { text: string; variant: BadgeVariant }[] = [
  { text: "Active", variant: "success" },
  { text: "Trial", variant: "default" },
  { text: "Past due", variant: "warning" },
  { text: "Suspended", variant: "error" },
  { text: "Canceled", variant: "faded" },
];

const BADGES: { variant: BadgeVariant; samples: string[] }[] = [
  { variant: "faded", samples: ["Archived", "Expired", "Superseded"] },
  { variant: "default", samples: ["Draft", "Stopped", "12 sites"] },
  { variant: "strong", samples: ["In progress", "Provisioning", "Selected"] },
  { variant: "success", samples: ["Deployed", "Active", "−12% cost"] },
  { variant: "warning", samples: ["Needs input", "Inactive", "Expiring soon"] },
  { variant: "error", samples: ["Failed", "Crashed", "+8% emissions"] },
];

const THEMES: BaseChipProps["theme"][] = [
  "default",
  "faded",
  "strong",
  "success",
  "warning",
  "error",
];

const CHIP_SAMPLES: { icon: IconEnum; text: string }[] = [
  { icon: "sites", text: "Factory" },
  { icon: "electricity", text: "Electricity" },
  { icon: "steam", text: "Steam" },
];

export const BadgesSection = () => (
  <Section
    id="badges"
    title="BaseBadge · BaseChip"
    props="BaseBadge variant · BaseChip theme × icon × borderless"
  >
    <Group title="BaseBadge · every variant">
      {BADGES.map(({ variant, samples }) => (
        <div key={variant} className="flex flex-col gap-2">
          {samples.map((text) => (
            <Specimen key={text} label={`variant="${variant}"`}>
              <BaseBadge variant={variant} text={text} />
            </Specimen>
          ))}
        </div>
      ))}
    </Group>

    <Group
      title="BaseBadge · in context"
      note="Next to a title and in a table cell"
    >
      <div className="flex items-center gap-3">
        <span className="font-display text-xl text-neutral-900">
          Q3 savings plan
        </span>
        <BaseBadge variant="success" text="Deployed" />
      </div>
      <div className="flex h-[42px] w-80 items-center justify-between border-y border-neutral-200 px-2 text-sm text-neutral-700">
        Boiler upgrade · Site A
        <BaseBadge variant="warning" text="Needs input" />
      </div>
    </Group>

    <Group
      title="Status mappings"
      note="Each domain maps its enum to BaseBadge; colour only where the status means something"
      className="flex-col flex-nowrap items-start gap-3"
    >
      <Specimen label="Workflow status">
        <span className="flex gap-2">
          {WORKFLOW_BADGES.map((badge) => (
            <BaseBadge key={badge.text} {...badge} />
          ))}
        </span>
      </Specimen>
      <Specimen label="Plan status">
        <span className="flex gap-2">
          {PLAN_BADGES.map((badge) => (
            <BaseBadge key={badge.text} {...badge} />
          ))}
        </span>
      </Specimen>
      <Specimen label="Chat status">
        <span className="flex gap-2">
          {CHAT_BADGES.map((badge) => (
            <BaseBadge key={badge.text} {...badge} />
          ))}
        </span>
      </Specimen>
      <Specimen label="Settings · subscription status">
        <span className="flex gap-2">
          {SUBSCRIPTION_BADGES.map((badge) => (
            <BaseBadge key={badge.text} {...badge} />
          ))}
        </span>
      </Specimen>
    </Group>

    {THEMES.map((theme) => (
      <Group key={theme} title={`BaseChip · theme="${theme}"`}>
        {CHIP_SAMPLES.map(({ icon, text }) => (
          <Specimen key={text} label={`icon="${icon}"`}>
            <BaseChip theme={theme} icon={icon} text={text} />
          </Specimen>
        ))}
        <Specimen label="borderless">
          <BaseChip theme={theme} icon="assets" text="Boiler 2" borderless />
        </Specimen>
      </Group>
    ))}
  </Section>
);
