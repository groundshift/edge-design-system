import type { CSSProperties, ReactNode } from "react";
import tokens from "../../../tokens/edge.tokens.json";
import MARK from "../../../assets/logos/groundshift-mark-light.svg?url";
import LOGO from "../../../assets/logos/groundshift-logo-light.svg?url";
import { CopyButton } from "@/components/CopyButton";
import { Group, Section } from "@/pages/mono/components/Section";
import { REPO_URL } from "@/site/links";
import { gradient as gradientImage, slideImage } from "@/site/gradient";
import { tw } from "@/utils/tw";

const NAV = [
  ["purpose", "Purpose"],
  ["colour", "Colour"],
  ["gradients", "Gradients"],
  ["type", "Type"],
  ["thai", "Thai"],
  ["shape", "Shape"],
  ["layouts", "Layouts"],
  ["check", "Good and bad"],
] as const;

const EMBER = Object.entries(tokens.classic.color.ember).filter(
  ([key]) => !key.startsWith("$"),
) as [string, { $value: string }][];

const CANVAS = [
  ["canvas", tokens.classic.color.canvas],
  ["ink", tokens.classic.color.ink],
  ["ink-soft", tokens.classic.color["ink-soft"]],
  ["ink-quiet", tokens.classic.color["ink-quiet"]],
  ["line", tokens.classic.color.line],
] as const;

const GRADIENTS = ["ember", "dusk", "aurora", "tide", "moss"] as const;

const TYPE: { role: string; spec: string; sample: ReactNode; style: string }[] =
  [
    {
      role: "Cover",
      spec: "Host Grotesk 700 · slide 58pt · web 72px",
      sample: "Stop silent cash leaks",
      style: "font-display font-bold text-5xl sm:text-7xl leading-none",
    },
    {
      role: "Headline",
      spec: "Host Grotesk 400 · slide 20 to 28pt · web 40px",
      sample: "Every month, factories bleed cash",
      style: "font-display text-3xl sm:text-[40px] leading-tight",
    },
    {
      role: "Result",
      spec: "Host Grotesk 600 · slide 36pt or more · web 64px",
      sample: "12% saved",
      style: "font-display font-semibold text-[64px] leading-none",
    },
    {
      role: "Statement",
      spec: "Instrument Serif 400 · slide 36pt · web 64px",
      sample: (
        <>
          Industrial AI with <em>zero disruption</em>
        </>
      ),
      style: "edge-serif text-[44px] sm:text-[64px]",
    },
    {
      role: "Price",
      spec: "Instrument Serif 400 · slide 36pt · web 64px",
      sample: "$7,099",
      style: "edge-serif text-[64px]",
    },
    {
      role: "Item heading",
      spec: "Instrument Serif 400 · slide 24pt, or 18pt when tight · web 32px",
      sample: (
        <>
          Figuring it out <em>drains</em> time and teams
        </>
      ),
      style: "edge-serif text-[32px]",
    },
    {
      role: "Body",
      spec: "Inter 400 · slide 9 to 10pt · web 16px",
      sample: "Works with your existing bills, sheets and ERP.",
      style: "text-base",
    },
    {
      role: "Label",
      spec: "IBM Plex Mono 400 · slide 8pt · web 12px",
      sample: "Beachhead",
      style: "font-mono text-xs",
    },
  ];

const Canvas = ({
  children,
  gradient,
  position,
  className,
  style,
}: {
  children?: ReactNode;
  gradient?: string;
  position?: string;
  className?: string;
  style?: CSSProperties;
}) => (
  <div
    className={tw("edge-classic", className)}
    style={{
      ...(gradient && { background: gradientImage(gradient, position) }),
      ...style,
    }}
  >
    {children}
  </div>
);

const GradientActions = ({ name }: { name: (typeof GRADIENTS)[number] }) => (
  <div className="flex shrink-0 items-center gap-3">
    <a
      href={slideImage(name)}
      download={`edge-${name}.jpg`}
      className="text-neutral-600 underline underline-offset-2 hover:text-neutral-900"
    >
      Slide image
    </a>
    <CopyButton
      value={tokens.classic.gradient[name].$value}
      label="Copy CSS"
    />
  </div>
);

/** The small numbered square beside an item heading. */
const NumberBox = ({ n }: { n: number }) => (
  <span className="flex h-5 w-5 shrink-0 items-center justify-center border border-current font-mono text-[11px] leading-none">
    {n}
  </span>
);

const Rail = ({ children }: { children: ReactNode }) => (
  <div className="flex items-center gap-2.5 text-xs font-medium">
    <img src={MARK} alt="" className="h-4 w-4" />
    {children}
  </div>
);

const quiet = { color: "var(--edge-ink-quiet)" };
const soft = { color: "var(--edge-ink-soft)" };

const SlideExample = () => (
  <Canvas
    gradient="ember"
    position="left top"
    // Enlarged, so the glow starts below the text.
    style={{ backgroundSize: "135%" }}
    className="flex aspect-video flex-col gap-5 p-5 sm:gap-12 sm:p-10"
  >
    <Rail>01 Pain points</Rail>
    <p className="max-w-xl font-display text-2xl leading-tight sm:text-4xl">
      Every month, factories bleed cash and risk losing deals.
    </p>
    <div className="grid grid-cols-3 gap-4 sm:gap-8">
      {[
        <>
          Costs leak <em>unseen</em>
        </>,
        <>
          Guesswork <em>drains</em> teams
        </>,
        <>
          AI <em>misses</em> context
        </>,
      ].map((text, i) => (
        <div key={i} className="space-y-2">
          <NumberBox n={i + 1} />
          <p className="edge-serif text-lg sm:text-3xl">{text}</p>
        </div>
      ))}
    </div>
  </Canvas>
);

const WebExample = () => (
  <Canvas gradient="tide" className="px-5 py-16 text-center sm:px-10 sm:py-28">
    <p className="mx-auto max-w-2xl font-display text-4xl leading-tight sm:text-6xl">
      Clear fixes before next month’s bill
    </p>
    <p className="mx-auto mt-5 max-w-md text-base" style={soft}>
      Groundshift reads the bills you already have and shows where money leaks.
    </p>
    <span
      className="mt-8 inline-block px-5 py-2.5 text-sm font-medium"
      style={{ background: "var(--edge-ink)", color: "var(--edge-canvas)" }}
    >
      See a sample report
    </span>
  </Canvas>
);

const SocialExample = () => (
  <Canvas
    gradient="dusk"
    position="right"
    className="flex aspect-square flex-col justify-between p-6 sm:p-8"
  >
    <img src={LOGO} alt="Groundshift" className="h-4 w-auto self-start" />
    <div>
      <p className="font-display text-6xl font-semibold leading-none sm:text-7xl">
        12%
      </p>
      <p className="edge-serif mt-3 text-3xl">
        lower energy cost, <em>same output</em>
      </p>
      <p className="mt-3 text-xs" style={quiet}>
        Sample figure
      </p>
    </div>
  </Canvas>
);

const ArcExample = () => (
  <Canvas className="relative aspect-square p-6 sm:p-8">
    <div
      className="absolute -right-[45%] -top-[10%] aspect-square w-[130%] border border-dashed"
      data-round
      style={{ borderColor: "#57534E" }}
    />
    <div
      className="edge-classic absolute bottom-[10%] left-[8%] flex aspect-square w-[58%] flex-col justify-center border border-current p-6"
      data-round
      style={{ background: gradientImage("ember"), position: "absolute" }}
    >
      <p className="edge-serif text-xl">First market</p>
      <p className="font-display text-3xl font-semibold">Foundries</p>
    </div>
    <p className="edge-serif absolute right-[7%] top-[24%] text-xl">
      All heavy industry
    </p>
  </Canvas>
);

const Verdict = ({
  good,
  note,
  children,
}: {
  good?: boolean;
  note: string;
  children: ReactNode;
}) => (
  <figure>
    {children}
    <figcaption className="mt-2 text-sm text-neutral-600">
      <span className="font-semibold text-neutral-900">
        {good ? "Good." : "Bad."}
      </span>{" "}
      {note}
    </figcaption>
  </figure>
);

export const ClassicPage = () => (
  <div className="bg-neutral-50">
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500&display=swap"
    />
    <div className="mx-auto flex max-w-[1440px] gap-8 px-4 py-10 sm:px-6">
      <aside className="sticky top-10 hidden h-fit w-52 shrink-0 lg:block">
        <h1 className="mb-6 font-display text-3xl leading-tight">
          Edge Classic
        </h1>
        <nav
          className="flex flex-col border-l border-neutral-200"
          aria-label="Sections"
        >
          {NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="-ml-px border-l border-transparent py-1.5 pl-3 text-sm text-neutral-500 transition-colors duration-ground hover:border-neutral-900 hover:text-neutral-900"
            >
              {label}
            </a>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 space-y-8">
        <h1 className="font-display text-3xl lg:hidden">Edge Classic</h1>

        <Section id="purpose" title="Purpose">
          <div className="grid gap-8 text-[15px] leading-6 text-neutral-700 md:grid-cols-2">
            <p>
              Edge Classic is for persuading: decks, the website, social posts
              and events. It adds warmth to the same brand with Instrument
              Serif, gradients and photography.
            </p>
            <p>
              It never appears in tables, charts or forms. The app may borrow
              one Classic moment at a time, such as sign-in, onboarding or an
              empty state.
            </p>
          </div>
        </Section>

        <Section id="colour" title="Colour">
          <Group
            title="Ember"
            note="The Groundshift brand orange. 500 is the brand colour."
          >
            <div className="grid w-full grid-cols-2 border border-neutral-200 sm:grid-cols-5 xl:grid-cols-10">
              {EMBER.map(([shade, { $value }]) => (
                <div
                  key={shade}
                  className="flex h-24 flex-col justify-end p-2 font-mono text-xxs"
                  style={{
                    background: $value,
                    color: Number(shade) > 500 ? "#FDFCFC" : "#17100F",
                  }}
                >
                  <span>ember-{shade}</span>
                  <span>{$value}</span>
                </div>
              ))}
            </div>
          </Group>
          <Group title="Canvas" note="Classic is dark by default">
            <div className="grid w-full grid-cols-2 border border-neutral-200 sm:grid-cols-5">
              {CANVAS.map(([name, { $value, $description }]) => (
                <div
                  key={name}
                  className="flex h-24 flex-col justify-between p-2 text-xxs"
                  style={{
                    background: $value,
                    color:
                      name === "canvas" || name === "line"
                        ? "#FDFCFC"
                        : "#17100F",
                  }}
                >
                  <span>{$description}</span>
                  <span className="font-mono">
                    {name} {$value}
                  </span>
                </div>
              ))}
            </div>
          </Group>
          <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-600">
            <li>
              Put dark text on solid ember-500. White text there is too faint to
              read.
            </li>
            <li>
              Ember stays out of the app, where terracotta already means money
              in charts.
            </li>
          </ul>
        </Section>

        <Section id="gradients" title="Gradients">
          <Canvas gradient="ember" className="h-72" />
          <div className="!mt-3 flex items-center justify-between gap-4 text-sm">
            <p>
              <span className="font-semibold">Ember.</span>{" "}
              {tokens.classic.gradient.ember.$description}
            </p>
            <GradientActions name="ember" />
          </div>
          <Canvas className="px-6 py-12 sm:px-10">
            <p className="edge-headline-fill w-fit font-display text-6xl font-semibold leading-tight sm:text-8xl">
              Bifröst OS
            </p>
          </Canvas>
          <div className="!mt-3 flex items-center justify-between gap-4 text-sm">
            <p>
              <span className="font-semibold">Headline.</span>{" "}
              {tokens.classic.gradient.headline.$description}
            </p>
            <CopyButton
              value={tokens.classic.gradient.headline.$value}
              label="Copy CSS"
            />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {GRADIENTS.slice(1).map((name) => (
              <div key={name}>
                <Canvas gradient={name} className="h-44" />
                <div className="mt-2 flex items-start justify-between gap-4 text-sm">
                  <p>
                    <span className="font-semibold capitalize">{name}.</span>{" "}
                    {tokens.classic.gradient[name].$description}
                  </p>
                  <GradientActions name={name} />
                </div>
              </div>
            ))}
          </div>
          <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-600">
            <li>One gradient per slide or screen, and mostly ember.</li>
            <li>
              Keep the dark part behind the text, and let the colour sit in a
              corner or along an edge.
            </li>
            <li>
              Use the images. A plain CSS or slide-tool gradient looks flat
              beside them.
            </li>
            <li>
              Need a new one? Follow{" "}
              <a
                href={`${REPO_URL}/blob/main/DESIGN.md#make-a-new-gradient`}
                className="underline underline-offset-2 hover:text-neutral-900"
              >
                Make a new gradient
              </a>
              . It comes with the script that made these.
            </li>
          </ul>
        </Section>

        <Section id="type" title="Type">
          <Canvas className="divide-y divide-[#35302D] px-5 sm:px-8">
            {TYPE.map(({ role, spec, sample, style }) => (
              <div
                key={role}
                className="flex flex-col gap-4 py-7 lg:flex-row lg:items-baseline lg:justify-between"
              >
                <p className={tw("min-w-0", style)}>{sample}</p>
                <p className="shrink-0 text-xs lg:text-right" style={quiet}>
                  {role}
                  <br />
                  {spec}
                </p>
              </div>
            ))}
          </Canvas>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold">
                Where Instrument Serif goes
              </h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-neutral-600">
                <li>Item headings: the short titles under a headline.</li>
                <li>Prices and what we offer, such as Custom Pricing.</li>
                <li>One statement or quote that stands alone on a page.</li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-neutral-600">
                Everything else is Host Grotesk or Inter. That includes the main
                headline, results we measured, buttons, menus, captions and body
                text.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">How to set it</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-neutral-600">
                <li>
                  Slides use three sizes: 36, 24 and 18pt. Never go smaller.
                </li>
                <li>
                  Make it at least twice the size of the text under it. At 18pt,
                  keep that text to 9pt.
                </li>
                <li>
                  Italicise one to three words that carry the point. A heading
                  of one word stays upright.
                </li>
                <li>Use one weight, in sentence case. Never bold it.</li>
                <li>Set units and small print beside a price in Inter.</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section id="thai" title="Thai">
          <p className="max-w-2xl text-[15px] leading-6 text-neutral-700">
            Instrument Serif has no Thai letters, so Thai is always IBM Plex
            Sans Thai, as in the app.
          </p>
          <Canvas className="space-y-8 p-6 sm:p-10">
            <p
              lang="th"
              className="text-3xl leading-[1.5] sm:text-[40px]"
              style={{ fontFamily: '"IBM Plex Sans Thai", sans-serif' }}
            >
              ทุกเดือน โรงงานเสียเงินไปโดยไม่รู้ตัว
            </p>
            <p lang="th" className="edge-serif text-[32px] sm:text-[44px]">
              หยุดเงินรั่วไหลด้วย Industrial AI
            </p>
            <p
              lang="th"
              className="text-base leading-7"
              style={{
                ...soft,
                fontFamily: '"IBM Plex Sans Thai", sans-serif',
              }}
            >
              ใช้ข้อมูลเดิมที่มีอยู่แล้ว ไม่ต้องเปลี่ยนระบบ
            </p>
          </Canvas>
          <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-600">
            <li>
              If a heading contains any Thai, set the whole line in IBM Plex
              Sans Thai, English words included.
            </li>
            <li>Give Thai headings a line height of 1.4.</li>
            <li>
              Do not italicise a Thai heading. Let size and weight carry the
              point.
            </li>
            <li>
              Item headings and statements are weight 500. Main headlines and
              body text are 400.
            </li>
          </ul>
        </Section>

        <Section id="shape" title="Shape">
          <div className="grid gap-8 md:grid-cols-2">
            <ArcExample />
            <div className="space-y-4 text-[15px] leading-6 text-neutral-700">
              <p>
                Cards, buttons and pictures have square corners, the same as the
                app. That is the clearest sign that both modes are one brand.
              </p>
              <p>
                Full circles and large arcs are welcome for photos and diagrams.
                Rounded rectangles and pills are not.
              </p>
              <p>
                Lines are 1px: solid around the thing that matters, dashed or
                dotted for what comes later.
              </p>
            </div>
          </div>
        </Section>

        <Section id="layouts" title="Layouts">
          <Group title="Slide" className="block">
            <SlideExample />
          </Group>
          <Group title="Web page opening" className="block">
            <WebExample />
          </Group>
          <Group title="Social post" className="block max-w-md">
            <SocialExample />
          </Group>
        </Section>

        <Section id="check" title="Good and bad">
          <div className="grid gap-8 md:grid-cols-2">
            <Verdict
              good
              note="One idea. The heading leads and the note is quiet."
            >
              <Canvas
                gradient="ember"
                className="flex aspect-[4/3] flex-col justify-end p-6"
              >
                <p className="edge-serif text-4xl">
                  Cash flow means <em>everything</em>
                </p>
                <p className="mt-3 max-w-[28ch] text-sm" style={soft}>
                  Small monthly leaks add up over a year.
                </p>
              </Canvas>
            </Verdict>
            <Verdict note="The heading is no bigger than the text, and there is too much to read.">
              <Canvas
                gradient="ember"
                className="flex aspect-[4/3] flex-col justify-end p-6"
              >
                <p className="edge-serif text-lg">Cash flow means everything</p>
                <p className="mt-2 text-sm">
                  Monthly leaks drain a large share of a factory’s budget, and
                  most teams never notice because the numbers sit in separate
                  bills, sheets and systems that nobody compares until the end
                  of the year, when it is already too late to fix them.
                </p>
              </Canvas>
            </Verdict>
            <Verdict
              good
              note="Square cards, one accent, dark text on solid ember."
            >
              <Canvas className="flex aspect-[4/3] items-center justify-center gap-4 p-6">
                <span
                  className="px-5 py-3 text-sm font-medium"
                  style={{
                    background: "var(--edge-ember-500)",
                    color: "var(--edge-canvas)",
                  }}
                >
                  Book a session
                </span>
                <span className="border border-current px-5 py-3 text-sm font-medium">
                  Read the story
                </span>
              </Canvas>
            </Verdict>
            <Verdict note="Several gradients compete, and white on ember is hard to read.">
              <Canvas
                gradient="aurora"
                className="flex aspect-[4/3] items-center justify-center gap-4 p-6"
              >
                <span
                  className="px-5 py-3 text-sm font-medium"
                  style={{ background: "var(--edge-ember-500)" }}
                >
                  Book a session
                </span>
                <span
                  className="px-5 py-3 text-sm font-medium"
                  style={{ background: "var(--edge-gradient-tide)" }}
                >
                  Read the story
                </span>
              </Canvas>
            </Verdict>
          </div>
        </Section>
      </main>
    </div>
  </div>
);
