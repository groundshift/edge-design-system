import { PageHeader } from "@/components/PageHeader";
import { InfoCard, InfoRow } from "@/components/InfoCard";
import { Divider } from "@/components/Divider";
import { SquareIcon } from "@/components/SquareIcon";
import { CopyButton } from "@/components/CopyButton";
import { Button } from "@/components/Buttons/Button";
import { IconButton } from "@/components/Buttons/IconButton";
import { BaseBadge } from "@/components/BaseBadge";
import { DeltaBadge } from "@/components/DeltaBadge";
import type { IconEnum } from "@/components/Icon/viewModel";
import { Group, Section, Specimen } from "../components/Section";

const SQUARE_ICONS: IconEnum[] = [
  "sites",
  "assets",
  "departments",
  "actions",
  "workflows",
  "reports",
  "electricity",
  "steam",
];

export const LayoutSection = () => (
  <Section
    id="layout"
    title="PageHeader · InfoCard · Divider · SquareIcon · CopyButton"
    props="title · description · actions · borderedBottom · InfoRow"
  >
    <Group
      title="PageHeader"
      className="w-full flex-col flex-nowrap items-stretch"
    >
      <Specimen
        label="title only"
        className="items-stretch border border-neutral-200 bg-neutral-50"
      >
        <PageHeader title="Sites" />
      </Specimen>
      <Specimen
        label="title + description"
        className="items-stretch border border-neutral-200 bg-neutral-50"
      >
        <PageHeader
          title="Actions"
          description="Savings actions grouped into plans. Approve one to deploy it."
        />
      </Specimen>
      <Specimen
        label="+ actions + borderedBottom"
        className="items-stretch border border-neutral-200 bg-neutral-50"
      >
        <PageHeader
          title="Workflows"
          description="How energy and material move through each site."
          borderedBottom
          actions={
            <>
              <Button variant="outline" leftIcon="search">
                Search
              </Button>
              <Button leftIcon="add">Create workflow</Button>
            </>
          }
        />
      </Specimen>
      <Specimen
        label="long title (truncates)"
        className="items-stretch border border-neutral-200 bg-neutral-50"
      >
        <PageHeader
          title="Chonburi Warehouse · Cold storage line 3 · Compressor B maintenance plan for the dry season"
          actions={<Button variant="tertiary">Edit</Button>}
        />
      </Specimen>
    </Group>

    <Group
      title="InfoCard + InfoRow"
      className="grid w-full grid-cols-1 gap-4 md:grid-cols-3"
    >
      <InfoCard title="Overview">
        <dl>
          <InfoRow label="Description" stacked>
            Main production site: boilers 1–2, steam distribution to lines 1–3
            and the shared cooling tower.
          </InfoRow>
          <InfoRow label="Status">
            <BaseBadge variant="success" text="On track" />
          </InfoRow>
          <InfoRow label="Type">Factory</InfoRow>
          <InfoRow label="Created">
            <span className="font-mono text-xs">2026-03-02</span>
          </InfoRow>
        </dl>
      </InfoCard>
      <InfoCard
        title="Identifiers"
        action={<IconButton icon="pencil" aria-label="Edit" />}
      >
        <dl>
          <InfoRow label="Site ID">
            <span className="font-mono text-xs">site_8f2a91c4</span>
            <CopyButton value="site_8f2a91c4" />
          </InfoRow>
          <InfoRow label="Org ID">
            <span className="font-mono text-xs">org_19be0a</span>
            <CopyButton value="org_19be0a" />
          </InfoRow>
        </dl>
      </InfoCard>
      <InfoCard
        title="This month"
        action={
          <Button variant="ghost" size="small">
            View all
          </Button>
        }
      >
        <dl>
          <InfoRow label="Cost">
            <span className="font-mono">฿ 412,060</span>
          </InfoRow>
          <InfoRow label="Emissions">
            <span className="font-mono">102.4 tCO₂e</span>
          </InfoRow>
          <InfoRow label="vs last month">
            <DeltaBadge value={-0.062} goodWhen="down" />
          </InfoRow>
        </dl>
      </InfoCard>
    </Group>

    <Group
      title="Divider"
      className="w-full max-w-md flex-col flex-nowrap items-stretch"
    >
      <p className="text-sm text-neutral-700">Above the divider</p>
      <Divider />
      <p className="text-sm text-neutral-700">Below the divider</p>
    </Group>

    <Group title="SquareIcon">
      {SQUARE_ICONS.map((icon) => (
        <Specimen key={icon} label={icon}>
          <SquareIcon icon={icon} />
        </Specimen>
      ))}
    </Group>

    <Group
      title="CopyButton"
      note="Click: the icon turns into a check for 1.5s"
    >
      <Specimen label="default">
        <CopyButton value="sample_key_0000" />
      </Specimen>
      <Specimen label='label="Copy API key"'>
        <CopyButton value="sample_key_0000" label="Copy API key" />
      </Specimen>
      <Specimen label="next to a value">
        <span className="flex items-center gap-1 border border-neutral-200 bg-white py-1 pl-3 pr-1">
          <span className="font-mono text-xs text-neutral-900">gs_...91c4</span>
          <CopyButton value="sample_key_0000" />
        </span>
      </Specimen>
    </Group>
  </Section>
);
