import { Link } from "react-router-dom";
import { BaseBadge } from "@/components/BaseBadge";
import { DeltaBadge } from "@/components/DeltaBadge";
import Icon from "@/components/Icon";
import { AI_PROMPT, INSTALL_COMMAND, REPO_URL } from "@/site/links";
import { gradient } from "@/site/gradient";
import { CopyBlock } from "@/site/CopyBlock";

const CHOICES = [
  ["App screens, dashboards, forms, tables", "Edge Mono"],
  ["Internal tools and prototypes of the app", "Edge Mono"],
  ["Pitch decks and one-pagers", "Edge Classic"],
  ["Website, social posts, event material", "Edge Classic"],
  [
    "App sign-in, onboarding and empty states",
    "Edge Mono, with one Classic moment",
  ],
  ["App screenshots inside a deck", "Edge Classic page, Edge Mono screenshot"],
];

const SHARED = [
  ["Headlines", "Host Grotesk"],
  ["Reading text", "Inter"],
  ["Data and small labels", "IBM Plex Mono"],
  ["Greys", "Warm stone, never blue-grey"],
  ["Corners", "Square"],
  ["Lines", "1px hairlines, almost no shadow"],
];

const MonoPanel = () => (
  <Link
    to="/mono"
    className="group flex min-h-[400px] flex-col justify-between border border-neutral-200 bg-white p-6 transition-colors duration-ground hover:border-neutral-500 sm:p-8"
  >
    <div>
      <h2 className="font-display text-3xl">Edge Mono</h2>
      <p className="mt-2 max-w-sm text-[15px] text-neutral-600">
        For working. Quiet and dense, so the numbers stand out.
      </p>
    </div>
    <div className="mt-8 border border-neutral-200">
      {[
        ["Rayong Plant", "฿184,200.00", -0.124, "Deployed", "success"],
        ["Chonburi Warehouse", "฿92,410.50", 0.063, "Needs input", "warning"],
        ["Bangkok HQ", "฿41,075.00", 0.002, "Draft", "default"],
      ].map(([site, cost, delta, status, variant]) => (
        <div
          key={site as string}
          className="flex h-11 items-center gap-3 border-b border-neutral-200 px-3 text-sm last:border-b-0"
        >
          <span className="min-w-0 flex-1 truncate">{site}</span>
          <span className="font-mono text-[13px] tabular-nums">{cost}</span>
          <span className="hidden w-16 sm:block">
            <DeltaBadge value={delta as number} goodWhen="down" />
          </span>
          <BaseBadge
            text={status as string}
            variant={variant as "success" | "warning" | "default"}
          />
        </div>
      ))}
    </div>
  </Link>
);

const ClassicPanel = () => (
  <Link
    to="/classic"
    className="edge-classic flex min-h-[400px] flex-col justify-between p-6 sm:p-8"
    style={{ background: gradient("ember") }}
  >
    <div>
      <h2 className="font-display text-3xl">Edge Classic</h2>
      <p
        className="mt-2 max-w-sm text-[15px]"
        style={{ color: "var(--edge-ink-soft)" }}
      >
        For persuading. Warmer and slower, with one idea at a time.
      </p>
    </div>
    <p className="edge-serif max-w-sm text-5xl sm:text-6xl">
      Stop the leaks you <em>can’t see.</em>
    </p>
  </Link>
);

export const HomePage = () => (
  <main className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
    <h1 className="max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
      One Groundshift brand, in two modes
    </h1>
    <p className="mt-4 max-w-2xl text-[15px] leading-6 text-neutral-600">
      Edge is how Groundshift looks. Use Edge Mono when someone is working, and
      Edge Classic when you want to win someone over.
    </p>

    <div className="mt-10 grid gap-4 *:min-w-0 lg:grid-cols-2">
      <MonoPanel />
      <ClassicPanel />
    </div>

    <section className="mt-16 grid gap-10 lg:grid-cols-2">
      <div>
        <h2 className="font-display text-2xl">Which one do I use?</h2>
        <dl className="mt-4 border-t border-neutral-200">
          {CHOICES.map(([making, mode]) => (
            <div
              key={making}
              className="flex justify-between gap-6 border-b border-neutral-200 py-3 text-sm"
            >
              <dt className="text-neutral-600">{making}</dt>
              <dd className="max-w-[45%] text-right font-medium">{mode}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h2 className="font-display text-2xl">What never changes</h2>
        <dl className="mt-4 border-t border-neutral-200">
          {SHARED.map(([what, value]) => (
            <div
              key={what}
              className="flex justify-between gap-6 border-b border-neutral-200 py-3 text-sm"
            >
              <dt className="text-neutral-600">{what}</dt>
              <dd className="text-right font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section id="use" className="mt-16">
      <h2 className="font-display text-2xl">Use it with AI</h2>
      <div className="mt-4 grid gap-10 *:min-w-0 lg:grid-cols-2">
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Any AI tool</h3>
          <p className="text-sm text-neutral-600">
            Paste this at the start of a chat. The tool needs web access.
          </p>
          <CopyBlock text={AI_PROMPT} label="Copy prompt" />
        </div>
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Claude</h3>
          <p className="text-sm text-neutral-600">
            Install the skill once and Claude applies Edge by itself. In Claude
            Code, run this. In the Claude app, zip the{" "}
            <code className="font-mono text-xs">skill/edge-design-system</code>{" "}
            folder and add it to your skills.
          </p>
          <CopyBlock text={INSTALL_COMMAND} label="Copy command" />
        </div>
      </div>
      <a
        href={REPO_URL}
        className="mt-6 inline-flex items-center gap-1.5 text-sm text-neutral-600 underline underline-offset-4 hover:text-neutral-900"
      >
        Tokens, logos and components are on GitHub
        <Icon icon="arrow-outward" aria-hidden className="h-3.5 w-3.5" />
      </a>
    </section>
  </main>
);
