// tokens/edge.tokens.json is the source. This writes everything generated
// from it, and refreshes the copies inside the Claude skill.
//   node scripts/build-tokens.mjs          write
//   node scripts/build-tokens.mjs --check  fail if anything is out of date
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
  readdirSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const source = JSON.parse(read("tokens/edge.tokens.json"));
const HEAD =
  "Generated from tokens/edge.tokens.json by `npm run tokens`. Do not edit.";
const isToken = (v) => v && typeof v === "object" && "$value" in v;

/** [["neutral-50", token], …] for a nested group. */
const flat = (group, prefix = "") =>
  Object.entries(group).flatMap(([key, value]) => {
    if (key.startsWith("$")) return [];
    const name = prefix ? `${prefix}-${key}` : key;
    return isToken(value) ? [[name, value]] : flat(value, name);
  });

const triplet = (hex) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");
const dark = (token) => token.$extensions?.["edge.dark"] ?? token.$value;
const family = (list) =>
  list.map((f) => (f.includes(" ") ? `"${f}"` : f)).join(", ");

const mono = flat(source.mono.color);
const themed = mono.filter(([name]) => !name.startsWith("danger"));
const danger = mono.filter(([name]) => name.startsWith("danger"));
const classic = flat(source.classic.color);
const gradients = flat(source.classic.gradient);

const css = `/* ${HEAD} */

/* Edge Mono: "R G B" triplets, so rgb(var(--gs-neutral-900) / 0.2) works. */
:root,
.light {
${themed.map(([n, t]) => `  --gs-${n}: ${triplet(t.$value)}; /* ${t.$value} */`).join("\n")}
}

.dark {
${themed.map(([n, t]) => `  --gs-${n}: ${triplet(dark(t))}; /* ${dark(t)} */`).join("\n")}
}

/* The same in both themes. */
:root {
${danger.map(([n, t]) => `  --gs-${n}: ${triplet(t.$value)}; /* ${t.$value} */`).join("\n")}
}

/* Edge Classic: ready-to-use values. */
:root {
${classic.map(([n, t]) => `  --edge-${n}: ${t.$value};`).join("\n")}
${gradients.map(([n, t]) => `  --edge-gradient-${n}: ${t.$value};`).join("\n")}
  --edge-font-display: ${family(source.type.display.$value)};
  --edge-font-body: ${family(source.type.body.$value)};
  --edge-font-mono: ${family(source.type.mono.$value)};
  --edge-font-serif: ${family(source.type.serif.$value)};
}
`;

const tailwind4 = `/* ${HEAD} */
/* Tailwind v4: import after "tailwindcss" and edge.css. The palette is closed. */
@theme {
  --color-*: initial;
  --radius-*: initial;
${mono.map(([n]) => `  --color-${n.replace("-default", "")}: rgb(var(--gs-${n}));`).join("\n")}
${classic.map(([n, t]) => `  --color-${n.startsWith("ember") ? n : `classic-${n}`}: ${t.$value};`).join("\n")}
  --font-sans: ${family(source.type.body.$value)};
  --font-display: ${family(source.type.display.$value)};
  --font-mono: ${family(source.type.mono.$value)};
  --font-serif: ${family(source.type.serif.$value)};
}
`;

const skill = "skill/edge-design-system/references";
const files = {
  "tokens/edge.css": css,
  "tokens/tailwind-v4.css": tailwind4,
  [`${skill}/DESIGN.md`]: read("DESIGN.md"),
  [`${skill}/edge.tokens.json`]: read("tokens/edge.tokens.json"),
  [`${skill}/edge.css`]: css,
  [`${skill}/edge-classic.css`]: read("styles/edge-classic.css"),
  "skill/edge-design-system/scripts/gradients.py": read("scripts/gradients.py"),
};
// The web-size gradient images, so the skill works on its own.
for (const f of readdirSync(join(root, "public/gradients")))
  if (f.endsWith(".webp"))
    files[`skill/edge-design-system/assets/gradients/${f}`] = readFileSync(
      join(root, "public/gradients", f),
    );

const check = process.argv.includes("--check");
const stale = Object.entries(files).filter(
  ([p, text]) => !existsSync(join(root, p)) ||
    !readFileSync(join(root, p)).equals(Buffer.from(text)),
);
if (check && stale.length) {
  console.error(
    `Out of date, run npm run tokens:\n${stale.map(([p]) => `  ${p}`).join("\n")}`,
  );
  process.exit(1);
}
for (const [p, text] of check ? [] : stale) {
  mkdirSync(dirname(join(root, p)), { recursive: true });
  writeFileSync(join(root, p), text);
}
console.log(
  check ? "Tokens are up to date." : `Tokens: ${stale.length} file(s) written.`,
);
