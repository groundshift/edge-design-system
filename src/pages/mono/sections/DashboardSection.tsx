import { useState } from "react";
import { Button } from "@/components/Buttons/Button";
import { ChartCard } from "@/components/ChartCard";
import { StackedBar } from "@/components/Charts/StackedBar";
import { RankedBars } from "@/components/Charts/RankedBars";
import { LineChart, type LinePoint } from "@/components/Charts/LineChart";
import { CARBON_RAMP, MONEY_RAMP } from "@/components/Charts/dataViz";
import { DeltaBadge } from "@/components/DeltaBadge";
import { KpiTile } from "@/components/KpiTile";
import { RangePicker, type RangeValue } from "@/components/RangePicker";
import { Group, Section, Specimen } from "../components/Section";
import { formatDate } from "@/i18n/format";

const DAY = 86_400_000;
const START = Date.UTC(2026, 8, 16);
const wave = (i: number, base: number, amp: number) =>
  Math.round(base + amp * Math.sin(i / 2.5) + (i % 4) * amp * 0.1);

const COMPARE: LinePoint[] = Array.from({ length: 30 }, (_, i) => ({
  t: START + i * DAY,
  present: wave(i, 150_000, 20_000),
  previous: wave(i + 3, 172_000, 18_000),
}));

const PRESETS = [
  { value: "7d", label: "7d" },
  { value: "30d", label: "30d" },
  { value: "3mo", label: "3mo" },
];

const thb = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "THB",
    currencyDisplay: "narrowSymbol",
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(n);

const RangeDemo = () => {
  const [value, setValue] = useState<RangeValue>({ preset: "30d" });
  const to = new Date();
  const from = new Date(to.getTime() - 29 * DAY);
  return (
    <RangePicker
      presets={PRESETS}
      value={value}
      onChange={setValue}
      resolved={{ from, to }}
      caption={"from" in value ? `${value.from} – ${value.to}` : value.preset}
    />
  );
};

export const DashboardSection = () => (
  <Section
    id="dashboard"
    title="KpiTile · DeltaBadge · ChartCard · RangePicker · StackedBar"
    props="DeltaBadge value × goodWhen · KpiTile loading · ChartCard loading/error/empty · LineChart colors/formatValue · RankedBars share/href/bare"
  >
    <Group title="DeltaBadge" note="goodWhen='down' for cost and emissions">
      <Specimen label="down · good">
        <DeltaBadge value={-0.124} goodWhen="down" />
      </Specimen>
      <Specimen label="up · bad">
        <DeltaBadge value={0.063} goodWhen="down" />
      </Specimen>
      <Specimen label="flat (< 0.5%)">
        <DeltaBadge value={0.002} goodWhen="down" />
      </Specimen>
      <Specimen label="up · good (goodWhen=up)">
        <DeltaBadge value={0.18} goodWhen="up" />
      </Specimen>
      <Specimen label="null → nothing">
        <span className="text-xs text-neutral-400">
          (<DeltaBadge value={null} goodWhen="down" />)
        </span>
      </Specimen>
    </Group>

    <Group
      title="KpiTile"
      className="grid w-full grid-cols-1 gap-0 border-y border-neutral-200 md:grid-cols-4"
    >
      <KpiTile
        label="Total cost"
        value="฿4.81M"
        delta={{ value: -0.124, goodWhen: "down" }}
        caption="vs previous 30 days"
      />
      <KpiTile
        label="Total emissions"
        value="1,312.0"
        unit="tCO₂e"
        delta={{ value: 0.063, goodWhen: "down" }}
        caption="vs previous 30 days"
      />
      <KpiTile
        label="Savings vs target"
        value="72%"
        caption="฿1.28M of ฿1.78M target"
      >
        <div className="mt-1 h-1.5 w-full bg-neutral-100">
          <div className="h-full w-[72%] bg-neutral-900" />
        </div>
      </KpiTile>
      <KpiTile label="Total cost" value="" loading />
    </Group>

    <Group title="RangePicker" note="Pick Custom to see the date pickers">
      <Specimen label="presets + Custom">
        <RangeDemo />
      </Specimen>
    </Group>

    <Group
      title="ChartCard states"
      className="grid w-full grid-cols-1 gap-4 lg:grid-cols-3"
    >
      <ChartCard
        title="Loading card"
        subtitle="loading"
        loading
        loadingHeight={120}
      />
      <ChartCard
        title="Cost flow"
        subtitle="error + Retry"
        error
        onRetry={() => {}}
      />
      <ChartCard
        title="Cost over time"
        subtitle="errorTitle + message (missing exchange rate)"
        errorTitle="Some costs can't be shown in THB yet"
        error="There's no exchange rate yet for MYR on 14 Nov 2026, VND on 15 Nov 2026. It usually arrives within a day; if it doesn't, ask your Groundshift contact."
        onRetry={() => {}}
      />
      <ChartCard
        title="Savings trajectory"
        subtitle="empty"
        empty={{
          icon: "actions",
          title: "No plan deployed yet",
          description: "Deploy a savings plan to track progress.",
          action: <Button variant="outline">Go to Actions</Button>,
        }}
      />
    </Group>

    <Group
      title="Comparison lines inside a ChartCard"
      className="w-full flex-col flex-nowrap items-stretch"
    >
      <ChartCard
        title="Cost and emissions over time"
        subtitle="Daily, compared with the previous 30 days."
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <LineChart
            bare
            title="cost · THB"
            series={[
              { key: "present", label: "This period" },
              { key: "previous", label: "Previous", dashed: true },
            ]}
            data={COMPARE}
            colors={[MONEY_RAMP[0], MONEY_RAMP[3]]}
            formatValue={thb}
            formatTick={(date) => formatDate(date, "day")}
            formatTooltipDate={(date) => formatDate(date, "weekdayDay")}
          />
          <LineChart
            bare
            title="emissions · tCO₂e"
            series={[
              { key: "present", label: "This period" },
              { key: "previous", label: "Previous", dashed: true },
            ]}
            data={COMPARE.map((p) => ({
              t: p.t,
              present: (p.present as number) / 4000,
              previous: (p.previous as number) / 4000,
            }))}
            colors={[CARBON_RAMP[0], CARBON_RAMP[3]]}
            formatValue={(n) => `${n.toFixed(1)} tCO₂e`}
            formatTick={(date) => formatDate(date, "day")}
            formatTooltipDate={(date) => formatDate(date, "weekdayDay")}
          />
        </div>
      </ChartCard>
    </Group>

    <Group
      title="RankedBars (bare, share + link) · StackedBar"
      className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2"
    >
      <ChartCard title="Top spending sites" subtitle="Share of total cost">
        <RankedBars
          bare
          ramp="money"
          formatValue={thb}
          items={[
            {
              label: "Rayong Plant",
              value: 2_120_000,
              share: 44,
              href: "/mono#dashboard",
            },
            {
              label: "Chonburi Warehouse",
              value: 1_080_000,
              share: 22,
              href: "/mono#dashboard",
            },
            { label: "Ayutthaya Campus", value: 740_000, share: 15 },
            { label: "Bangkok HQ", value: 510_000, share: 11 },
            { label: "Chiang Mai Branch", value: 200_000, share: 4 },
            { label: "Khon Kaen Depot", value: 96_000, share: 2 },
          ]}
        />
      </ChartCard>
      <ChartCard
        title="Emissions by activity"
        subtitle="carbon ramp · top 4 + Other"
      >
        <StackedBar
          ramp="carbon"
          maxItems={4}
          total={1204.6}
          formatValue={(n) => `${n.toFixed(1)} t`}
          items={[
            { label: "Steam generation", value: 457.7 },
            { label: "Purchased electricity", value: 289.1 },
            { label: "Transport", value: 192.7 },
            { label: "Refrigerants", value: 120.5 },
            { label: "Waste", value: 84.3 },
          ]}
        />
      </ChartCard>
    </Group>
  </Section>
);
