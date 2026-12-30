import { CARBON_RAMP, MONEY_RAMP, OTHER } from "@/components/Charts/dataViz";
import { DeltaBadge } from "@/components/DeltaBadge";
import Icon from "@/components/Icon";
import { ICON_NAMES } from "@/components/Icon/viewModel";
import { Kbd } from "@/components/Kbd";
import { useTheme } from "@/theme/useTheme";
import { Group, Section, Specimen } from "../components/Section";

// Light and dark values (src/index.css). Literal classes so Tailwind picks
// them up; the swatches paint from the tokens, so they follow the theme.
const NEUTRAL = [
  { shade: "50", light: "#FAFAF9", dark: "#231F1D", bg: "bg-neutral-50" },
  { shade: "100", light: "#F5F5F4", dark: "#292524", bg: "bg-neutral-100" },
  { shade: "200", light: "#E7E5E4", dark: "#35302D", bg: "bg-neutral-200" },
  { shade: "300", light: "#D6D3D1", dark: "#44403C", bg: "bg-neutral-300" },
  { shade: "400", light: "#A8A29E", dark: "#78716C", bg: "bg-neutral-400" },
  { shade: "500", light: "#78716C", dark: "#A8A29E", bg: "bg-neutral-500" },
  { shade: "600", light: "#57534E", dark: "#D6D3D1", bg: "bg-neutral-600" },
  { shade: "700", light: "#44403C", dark: "#E7E5E4", bg: "bg-neutral-700" },
  { shade: "800", light: "#292524", dark: "#F5F5F4", bg: "bg-neutral-800" },
  { shade: "900", light: "#1C1917", dark: "#FAFAF9", bg: "bg-neutral-900" },
  { shade: "950", light: "#0C0A09", dark: "#FFFFFF", bg: "bg-neutral-950" },
];

// Literal class names so Tailwind picks them up.
const STATUS = [
  {
    name: "success",
    tint: "bg-success-50 border-success-200 text-success-700",
    solid: "bg-success-500",
  },
  {
    name: "warning",
    tint: "bg-warning-50 border-warning-200 text-warning-700",
    solid: "bg-warning-500",
  },
  {
    name: "error",
    tint: "bg-error-50 border-error-200 text-error-700",
    solid: "bg-error-500",
  },
];

const TYPE = [
  {
    name: "Display · Host Grotesk 40",
    className: "font-display text-[40px] leading-tight font-normal",
  },
  {
    name: "H1 · Host Grotesk 30",
    className: "font-display text-3xl font-normal",
  },
  {
    name: "H2 · Host Grotesk 24",
    className: "font-display text-2xl font-normal",
  },
  { name: "H3 · Inter 18 / 600", className: "text-lg font-semibold" },
  { name: "Body · Inter 15", className: "text-[15px]" },
  { name: "Body small · Inter 14", className: "text-sm" },
  { name: "Caption · Inter 12", className: "text-xs text-neutral-500" },
  { name: "Micro · Inter 10 (xxs)", className: "text-xxs text-neutral-500" },
  {
    name: "Numbers · Plex Mono 13",
    className: "font-mono text-[13px] tabular-nums",
  },
];

// Data-viz light and dark values (src/index.css); `color` is the dataViz.ts
// theme colour, so the swatch paints from the token and follows the theme.
type DataSwatch = { label: string; light: string; dark: string; color: string };

const MONEY = [
  ["#C45332", "#C45332"],
  ["#D2693D", "#D2693D"],
  ["#D77B4D", "#D77B4D"],
  ["#E5AF8B", "#E5AF8B"],
  ["#E6CFB8", "#E6CFB8"],
].map(([light, dark], i) => ({
  label: `money ${i + 1}`,
  light,
  dark,
  color: MONEY_RAMP[i],
}));

const CARBON = [
  ["#292524", "#E7E5E4"],
  ["#44403C", "#D6D3D1"],
  ["#78716C", "#A8A29E"],
  ["#D6D3D1", "#78716C"],
  ["#E7E5E4", "#44403C"],
].map(([light, dark], i) => ({
  label: `carbon ${i + 1}`,
  light,
  dark,
  color: CARBON_RAMP[i],
}));

const OTHER_SWATCH = {
  label: "other",
  light: "#E7E5E4",
  dark: "#44403C",
  color: OTHER,
};

/** Data-viz swatches in the current theme, labelled light / dark. */
const Swatches = ({ colors }: { colors: DataSwatch[] }) => {
  const { resolved } = useTheme();
  return (
    <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(88px,1fr))] border border-neutral-200">
      {colors.map((swatch) => (
        <div
          key={swatch.label}
          className="flex h-16 flex-col justify-end p-1.5 font-mono text-xxs"
          style={{
            background: swatch.color,
            color: isLight(swatch[resolved]) ? "#1C1917" : "#fff",
          }}
        >
          <span>{swatch.label}</span>
          <span>
            {swatch.light} / {swatch.dark}
          </span>
        </div>
      ))}
    </div>
  );
};

/** The neutral ramp in the current theme, labelled light / dark. */
const NeutralSwatches = () => {
  const { resolved } = useTheme();
  return (
    <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(88px,1fr))] border border-neutral-200">
      {NEUTRAL.map((n) => (
        <div
          key={n.shade}
          className={`flex h-16 flex-col justify-end p-1.5 font-mono text-xxs ${n.bg}`}
          style={{ color: isLight(n[resolved]) ? "#1C1917" : "#fff" }}
        >
          <span>neutral-{n.shade}</span>
          <span>
            {n.light} / {n.dark}
          </span>
        </div>
      ))}
    </div>
  );
};

function isLight(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
}

export const FoundationsSection = () => (
  <Section
    id="foundations"
    title="Foundations"
    props="tailwind neutral · success · warning · error · radius 0"
  >
    <Group title="Neutral (stone) · ~90% of the UI" note="light / dark">
      <NeutralSwatches />
    </Group>

    <Group title="Status · ~10%, meaning only">
      {STATUS.map((s) => (
        <div key={s.name} className="flex items-center gap-3">
          <span className={`h-8 w-8 ${s.solid}`} />
          <span className={`border px-2 py-1 text-xs font-medium ${s.tint}`}>
            {s.name} pair
          </span>
        </div>
      ))}
    </Group>

    <Group
      title="Same in both themes"
      note="scrim behind dialogs and panels; the danger button"
    >
      <div className="relative h-16 w-32 border border-neutral-200 bg-white p-2">
        <span className="block h-2 w-3/4 bg-neutral-200" />
        <span className="mt-1.5 block h-2 w-1/2 bg-neutral-200" />
        <span className="absolute inset-0 flex items-end bg-scrim/30 p-1.5 font-mono text-xxs text-danger-ink">
          bg-scrim/30
        </span>
      </div>
      <div className="flex">
        <span className="flex h-16 w-24 items-end bg-danger p-1.5 font-mono text-xxs text-danger-ink">
          danger
        </span>
        <span className="flex h-16 w-24 items-end bg-danger-hover p-1.5 font-mono text-xxs text-danger-ink">
          danger-hover
        </span>
        <span className="flex h-16 w-24 items-end bg-danger-active p-1.5 font-mono text-xxs text-danger-ink">
          danger-active
        </span>
      </div>
    </Group>

    <Group
      title="The palette is closed"
      className="w-full max-w-2xl flex-col flex-nowrap items-stretch"
    >
      <p className="text-sm text-neutral-600">
        <code className="font-mono text-xs">tailwind.config.js</code> defines
        only white, neutral and the three status scales, plus the fixed{" "}
        <code className="font-mono text-xs">scrim</code> and{" "}
        <code className="font-mono text-xs">danger</code>. There are no brand or
        accent colours and none of Tailwind&apos;s defaults, so a class like{" "}
        <code className="font-mono text-xs">bg-blue-50</code> compiles to
        nothing. A bare <code className="font-mono text-xs">border</code> is
        neutral-200. Each colour is a{" "}
        <code className="font-mono text-xs">--gs-*</code> variable in{" "}
        <code className="font-mono text-xs">src/index.css</code>: light on{" "}
        <code className="font-mono text-xs">:root</code>, dark on{" "}
        <code className="font-mono text-xs">.dark</code>. Chart colours live in{" "}
        <code className="font-mono text-xs">components/Charts/dataViz.ts</code>.
      </p>
    </Group>

    <Group
      title="Data viz · chart marks only"
      className="w-full flex-col flex-nowrap items-stretch"
    >
      <p className="text-xs text-neutral-500">
        Money · terracotta ramp (rank 1 → 5) · light / dark, the same in both
        themes
      </p>
      <Swatches colors={MONEY} />
      <p className="text-xs text-neutral-500">
        Carbon · stone ramp (rank 1 → 5) · light / dark, inverted in dark so
        rank 1 is the lightest
      </p>
      <Swatches colors={CARBON} />
      <p className="text-xs text-neutral-500">Other · everything past rank 5</p>
      <div className="w-40">
        <Swatches colors={[OTHER_SWATCH]} />
      </div>
    </Group>

    <Group
      title="Type"
      className="w-full flex-col flex-nowrap items-stretch gap-0"
    >
      {TYPE.map((t) => (
        <div
          key={t.name}
          className="flex flex-wrap items-baseline justify-between gap-4 border-b border-neutral-100 py-3 last:border-b-0"
        >
          <span className={`text-neutral-900 ${t.className}`}>
            {t.className.includes("font-mono")
              ? "1,284,503.20 kgCO₂e"
              : "Cost down 12% vs last quarter"}
          </span>
          <code className="font-mono text-xxs text-neutral-400">{t.name}</code>
        </div>
      ))}
    </Group>

    <Group
      title="Icons"
      note={`${ICON_NAMES.length} registered · <Icon icon="…" />`}
      className="w-full gap-0 border-l border-t border-neutral-200"
    >
      {ICON_NAMES.map((name) => (
        <div
          key={name}
          title={name}
          className="flex w-28 flex-col items-center gap-2 border-b border-r border-neutral-200 px-2 py-3"
        >
          <Icon icon={name} className="h-5 w-5 text-neutral-700" />
          <code className="w-full truncate text-center font-mono text-xxs text-neutral-500">
            {name}
          </code>
        </div>
      ))}
    </Group>

    <Group
      title="Icon rules"
      note="Real icons, never text glyphs (↗ → ↑ ↓); Kbd key symbols are fine"
    >
      <Specimen label="arrow-forward · between two values">
        <span className="inline-flex items-center gap-1 font-mono text-xs text-neutral-600">
          2026-01-01
          <Icon
            icon="arrow-forward"
            aria-hidden
            className="h-3 w-3 shrink-0 text-neutral-400"
          />
          now
        </span>
      </Specimen>
      <Specimen label="arrow-outward · leaves the app">
        <span className="inline-flex items-center gap-2 text-sm text-neutral-700">
          Feedback to Groundshift
          <Icon
            icon="arrow-outward"
            aria-hidden
            className="h-3.5 w-3.5 text-neutral-400"
          />
        </span>
      </Specimen>
      <Specimen label="arrow-up (turned over for down, arrow-forward when flat)">
        <span className="flex items-center gap-2">
          <DeltaBadge value={-0.124} goodWhen="down" />
          <DeltaBadge value={0.063} goodWhen="down" />
          <DeltaBadge value={0.002} goodWhen="down" />
        </span>
      </Specimen>
      <Specimen label="Kbd keeps key symbols">
        <span className="flex items-center gap-1 text-xs text-neutral-500">
          <Kbd>↵</Kbd> send · <Kbd>⇧↵</Kbd> new line
        </span>
      </Specimen>
    </Group>

    <Group title="Shape · elevation · motion">
      <div className="flex h-20 w-32 items-center justify-center border border-neutral-200 text-xs text-neutral-500">
        radius 0
      </div>
      <div className="flex h-20 w-32 items-center justify-center border border-neutral-200 bg-white text-xs text-neutral-500 shadow-soft-lift">
        floating (soft-lift)
      </div>
      <div className="flex h-20 w-32 items-center justify-center bg-neutral-900 text-xs text-white transition-colors duration-ground hover:bg-neutral-700">
        hover · 150ms
      </div>
    </Group>
  </Section>
);
