import { Toast } from "@/components/Toast";
import { Button } from "@/components/Buttons/Button";
import { FallbackDisplay } from "@/components/FallbackDisplay";
import { Skeleton } from "@/components/Skeleton";
import { Spinner } from "@/components/Spinner";
import { Markdown } from "@/components/Markdown";
import { DevMockBar } from "@/components/DevMockBar";
import { TopBanner } from "@/components/TopBanner";
import { useState } from "react";
import { Group, Section, Specimen } from "../components/Section";

const TYPES = ["success", "error", "warning", "info"] as const;

const TITLES: Record<(typeof TYPES)[number], [string, string]> = {
  success: ["Plan deployed", "6 actions were assigned to their owners."],
  error: [
    "Couldn't save site",
    "The name is already used in this organization.",
  ],
  warning: [
    "Subscription expires in 7 days",
    "Renew to keep syncing device data.",
  ],
  info: ["Report is being generated", "We'll email you when it's ready."],
};

const REPLY = [
  "### Rayong Plant · September",
  "",
  "I found **6 line items** on 2 bills. Two need a site check:",
  "",
  "- Meter 1: Rayong Plant",
  "- Meter 2: ~~Bangkok HQ~~ Chonburi Warehouse",
  "",
  "| Item | Amount | Cost (THB) |",
  "| --- | ---: | ---: |",
  "| Energy charge | 182,400 kWh | 712,320.00 |",
  "| Demand charge | 1,240 kW | 96,410.00 |",
  "",
  "Tariff code `TOU-4.2`, from the [PEA tariff page](https://www.pea.co.th).",
].join("\n");

const SCENARIOS = [
  { value: "full", label: "Full data" },
  { value: "empty", label: "No data" },
  { value: "error", label: "Every request fails" },
] as const;

const MockBarDemo = () => {
  const [scenario, setScenario] = useState<string>("full");
  return (
    <DevMockBar
      scenarios={SCENARIOS}
      scenario={scenario}
      onChange={(next) => setScenario(next ?? "full")}
    />
  );
};

export const FeedbackSection = () => (
  <Section
    id="feedback"
    title="Toast · TopBanner · FallbackDisplay · Skeleton · Markdown · DevMockBar · Spinner"
    props="Toast type × description × duration × action · TopBanner icon × action · FallbackDisplay align × icon × children"
  >
    <Group title="Toast" note="Appears bottom-right">
      {TYPES.map((type) => (
        <Specimen key={type} label={`type="${type}"`}>
          <Button
            variant="outline"
            onClick={() => Toast({ type, title: TITLES[type][0] })}
          >
            {type}
          </Button>
        </Specimen>
      ))}
      {TYPES.map((type) => (
        <Specimen key={`${type}-desc`} label={`${type} + description`}>
          <Button
            variant="tertiary"
            onClick={() =>
              Toast({
                type,
                title: TITLES[type][0],
                description: TITLES[type][1],
              })
            }
          >
            {type} + text
          </Button>
        </Specimen>
      ))}
      <Specimen label="duration={10000}">
        <Button
          variant="ghost"
          onClick={() =>
            Toast({
              type: "info",
              title: "Stays for 10 seconds",
              duration: 10000,
            })
          }
        >
          Long toast
        </Button>
      </Specimen>
      <Specimen label="action (Undo)">
        <Button
          variant="ghost"
          onClick={() =>
            Toast({
              type: "success",
              title: 'Dismissed "Fix the power factor at Site A"',
              description: "It won't be suggested again.",
              action: {
                label: "Undo",
                onClick: () => Toast({ type: "info", title: "Put back" }),
              },
            })
          }
        >
          With action
        </Button>
      </Specimen>
    </Group>

    <Group
      title="TopBanner"
      note="Above the whole app, no close; AppUpdateBanner shows it when a newer build is deployed"
      className="w-full flex-col flex-nowrap items-stretch"
    >
      <Specimen label="action (the app-update banner)">
        <div className="w-full border border-neutral-200">
          <TopBanner action={{ label: "Refresh", onClick: () => {} }}>
            A new version of Groundshift is available. Refresh to update.
          </TopBanner>
        </div>
      </Specimen>
      <Specimen label="narrow · long text wraps, the button never does">
        <div className="w-full max-w-md border border-neutral-200">
          <TopBanner action={{ label: "Refresh", onClick: () => {} }}>
            A new version of Groundshift is available. Refresh to update; pages
            with unsaved changes still ask first.
          </TopBanner>
        </div>
      </Specimen>
    </Group>

    <Group
      title="FallbackDisplay"
      className="grid w-full grid-cols-1 gap-4 md:grid-cols-2"
    >
      <Specimen
        label='align="left" · icon'
        className="border border-neutral-200 p-6"
      >
        <FallbackDisplay
          icon="actions"
          header="No actions yet"
          description="Ask Chat to analyse your sites and suggest savings actions."
        />
      </Specimen>
      <Specimen
        label='align="left" · icon · CTA'
        className="border border-neutral-200 p-6"
      >
        <FallbackDisplay
          icon="workflows"
          header="No workflows"
          description="Map how energy flows through a site to find waste."
        >
          <Button leftIcon="add" variant="tertiary">
            Create workflow
          </Button>
        </FallbackDisplay>
      </Specimen>
      <Specimen
        label='align="center" · icon · CTA'
        className="items-center border border-neutral-200 p-6"
      >
        <FallbackDisplay
          icon="reports"
          header="No reports"
          description="Reports appear here after your first month of data."
          align="center"
        >
          <Button leftIcon="add">Generate report</Button>
        </FallbackDisplay>
      </Specimen>
      <Specimen
        label='align="center" · no icon · error'
        className="items-center border border-neutral-200 p-6"
      >
        <FallbackDisplay
          header="Something went wrong"
          description="We couldn't load this page. Try again in a moment."
          align="center"
        >
          <Button variant="outline" leftIcon="reset">
            Retry
          </Button>
        </FallbackDisplay>
      </Specimen>
    </Group>

    <Group title="Skeleton (shapes)">
      <Specimen label="text lines" className="w-64">
        <div className="w-full space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
        </div>
      </Specimen>
      <Specimen label="KPI tile">
        <div className="w-56 space-y-3 border border-neutral-200 bg-white p-4">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-9 w-40" />
          <Skeleton className="h-3 w-32" />
        </div>
      </Specimen>
      <Specimen label="chart block">
        <Skeleton className="h-32 w-72" />
      </Specimen>
      <Specimen label="avatar / icon">
        <Skeleton className="h-10 w-10" />
      </Specimen>
    </Group>

    <Group
      title="Markdown"
      note="Agent replies: GFM (tables, strikethrough) + KaTeX; links open in a new tab"
      className="w-full max-w-xl flex-col flex-nowrap items-stretch"
    >
      <Markdown className="text-neutral-900">{REPLY}</Markdown>
    </Group>

    <Group
      title="DevMockBar"
      note="Only in localdev / development builds, with ?mock=<scenario>"
      className="w-full flex-col flex-nowrap items-stretch"
    >
      <MockBarDemo />
    </Group>

    <Group title="Spinner" note="The one intentionally round element">
      {[12, 16, 20, 28, 40].map((size) => (
        <Specimen key={size} label={`size={${size}}`}>
          <span className="text-neutral-900">
            <Spinner size={size} />
          </span>
        </Specimen>
      ))}
      <Specimen label="muted (text-neutral-400)">
        <span className="text-neutral-400">
          <Spinner size={20} />
        </span>
      </Specimen>
      <Specimen label="on ink">
        <span className="flex h-10 w-10 items-center justify-center bg-neutral-900 text-white">
          <Spinner size={16} />
        </span>
      </Specimen>
    </Group>
  </Section>
);
