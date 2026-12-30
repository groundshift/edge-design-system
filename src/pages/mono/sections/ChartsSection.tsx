import {
  LineChart,
  type LinePoint,
  type LineSeries,
} from "@/components/Charts/LineChart";
import { RankedBars, type RankedItem } from "@/components/Charts/RankedBars";
import { Group, Section, Specimen } from "../components/Section";

// Deterministic mock data (no Math.random, so the page looks the same on reload).
const START = Date.UTC(2026, 9, 16, 2, 0); // 09:00 Bangkok
const HOUR = 3_600_000;
const wave = (i: number, base: number, amp: number, phase = 0) =>
  Math.round(
    (base + amp * Math.sin(i / 3 + phase) + (i % 5) * amp * 0.08) * 10,
  ) / 10;

const points = (
  count: number,
  make: (i: number) => Record<string, number | null>,
): LinePoint[] =>
  Array.from({ length: count }, (_, i) => ({
    t: START + i * HOUR,
    ...make(i),
  }));

const SINGLE = points(24, (i) => ({ cost: wave(i, 380, 60) }));

const FIVE_KEYS = ["a", "b", "c", "d", "e"];
const FIVE_SERIES: LineSeries[] = FIVE_KEYS.map((key, i) => ({
  key,
  label: `Site ${i + 1}`,
}));
const FIVE = points(24, (i) =>
  Object.fromEntries(
    FIVE_KEYS.map((k, j) => [k, wave(i, 420 - j * 70, 30 - j * 4, j)]),
  ),
);

const TWO_SERIES: LineSeries[] = [
  { key: "actual", label: "Actual" },
  { key: "plan", label: "Plan", dashed: true },
];
const TWO = points(24, (i) => ({
  actual: wave(i, 300, 40),
  plan: Math.round((320 - i * 3) * 10) / 10,
}));

const CARBON_SERIES: LineSeries[] = [
  { key: "scope1", label: "Scope 1" },
  { key: "scope2", label: "Scope 2" },
  { key: "scope3", label: "Scope 3" },
];
const CARBON = points(24, (i) => ({
  scope1: wave(i, 120, 15),
  scope2: wave(i, 90, 10, 1),
  scope3: wave(i, 60, 8, 2),
}));

const FLAG = points(24, (i) => ({
  running: i % 7 < 4 ? 1 : i % 7 === 4 ? 0.5 : 0,
}));
const GAPS = points(24, (i) => ({
  kwh: i >= 8 && i <= 11 ? null : i >= 18 && i <= 19 ? null : wave(i, 52, 9),
}));

const SPEND: RankedItem[] = [
  { label: "Rayong Plant", value: 4_812_300 },
  { label: "Chonburi Warehouse", value: 2_140_900 },
  { label: "Ayutthaya Campus", value: 1_388_000 },
  { label: "Bangkok HQ", value: 912_450 },
  { label: "Chiang Mai Branch", value: 204_770 },
  { label: "Khon Kaen Depot", value: 180_200 },
  { label: "Phuket Outlet", value: 96_400 },
  { label: "Hat Yai Office", value: 61_900 },
];

const EMIT: RankedItem[] = [
  { label: "Rayong Plant", value: 1204.6 },
  { label: "Chonburi Warehouse", value: 512.9 },
  { label: "Ayutthaya Campus", value: 301.4 },
  { label: "Bangkok HQ", value: 88.2 },
  { label: "Chiang Mai Branch", value: 21.7 },
];

const thb = (n: number) => `฿ ${n.toLocaleString("en-US")}`;
const tco2 = (n: number) =>
  `${n.toLocaleString("en-US", { maximumFractionDigits: 1 })} t`;

export const ChartsSection = () => (
  <Section
    id="charts"
    title="Charts"
    props="LineChart series × ramp × kind × loading · RankedBars ramp × maxItems"
  >
    <Group
      title="LineChart"
      className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2"
    >
      <Specimen
        label="1 series → always ink · Latest/Min/Max"
        className="items-stretch"
      >
        <LineChart
          title="total_cost"
          series={[{ key: "cost", label: "Cost" }]}
          data={SINGLE}
        />
      </Specimen>
      <Specimen
        label='2 series · ramp="money" · plan dashed'
        className="items-stretch"
      >
        <LineChart
          title="cost_vs_plan"
          series={TWO_SERIES}
          data={TWO}
          ramp="money"
        />
      </Specimen>
      <Specimen label='5 series · ramp="money"' className="items-stretch">
        <LineChart
          title="cost_by_site"
          series={FIVE_SERIES}
          data={FIVE}
          ramp="money"
        />
      </Specimen>
      <Specimen label='3 series · ramp="carbon"' className="items-stretch">
        <LineChart
          title="emissions_by_scope"
          series={CARBON_SERIES}
          data={CARBON}
          ramp="carbon"
        />
      </Specimen>
      <Specimen label='5 series · ramp="carbon"' className="items-stretch">
        <LineChart
          title="emissions_by_site"
          series={FIVE_SERIES}
          data={FIVE}
          ramp="carbon"
        />
      </Specimen>
      <Specimen label='kind="boolean" · step line' className="items-stretch">
        <LineChart
          title="boiler.running"
          series={[{ key: "running", label: "Running" }]}
          data={FLAG}
          kind="boolean"
        />
      </Specimen>
      <Specimen label="gaps (null) break the line" className="items-stretch">
        <LineChart
          title="meter.kwh"
          series={[{ key: "kwh", label: "kWh" }]}
          data={GAPS}
        />
      </Specimen>
      <Specimen label="height={260}" className="items-stretch">
        <LineChart
          title="total_cost (tall)"
          series={[{ key: "cost", label: "Cost" }]}
          data={SINGLE}
          height={260}
        />
      </Specimen>
      <Specimen label="empty" className="items-stretch">
        <LineChart
          title="total_cost"
          series={[{ key: "cost", label: "Cost" }]}
          data={[]}
        />
      </Specimen>
      <Specimen label="loading" className="items-stretch">
        <LineChart
          title="total_cost"
          series={[{ key: "cost", label: "Cost" }]}
          data={[]}
          loading
        />
      </Specimen>
    </Group>

    <Group
      title="RankedBars"
      className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2"
    >
      <Specimen
        label='ramp="money" · 8 items → top 5 + Other'
        className="items-stretch"
      >
        <RankedBars
          title="top_spending_sites"
          items={SPEND}
          ramp="money"
          formatValue={thb}
        />
      </Specimen>
      <Specimen label='ramp="carbon" · exactly 5' className="items-stretch">
        <RankedBars
          title="top_emitting_sites"
          items={EMIT}
          ramp="carbon"
          formatValue={tco2}
        />
      </Specimen>
      <Specimen label="maxItems={3}" className="items-stretch">
        <RankedBars
          title="top_3_spending"
          items={SPEND}
          ramp="money"
          maxItems={3}
          formatValue={thb}
        />
      </Specimen>
      <Specimen label="single item" className="items-stretch">
        <RankedBars
          title="only_site"
          items={[SPEND[0]]}
          ramp="money"
          formatValue={thb}
        />
      </Specimen>
    </Group>
  </Section>
);
