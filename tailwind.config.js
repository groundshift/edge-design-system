/**
 * A palette colour read from its --gs-* variable (an "R G B" triplet), so
 * opacity modifiers like bg-neutral-900/20 keep working.
 */
const token = (name) => `rgb(var(--gs-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  // The theme is a class on <html>, set by src/theme (and index.html's
  // pre-paint script).
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    // Edge Mono: every radius utility is 0 (override, not extend). Avatar is
    // the one circle, via [data-round] in index.css.
    borderRadius: {
      none: "0",
      sm: "0",
      DEFAULT: "0",
      md: "0",
      lg: "0",
      xl: "0",
      "2xl": "0",
      "3xl": "0",
      full: "0",
    },
    // Edge Mono's closed palette: neutral for everything, success / warning /
    // error for status only. Tailwind's default palette (gray, blue, …) and
    // the old brand colours are gone on purpose, so a stray accent class
    // compiles to nothing. Data-viz colours live in components/Charts/dataViz.ts.
    // The values live in src/index.css: light on :root, dark on .dark , so components keep one set of classes for both themes.
    colors: {
      transparent: "transparent",
      current: "currentColor",
      inherit: "inherit",
      white: token("white"),
      neutral: {
        50: token("neutral-50"),
        100: token("neutral-100"),
        200: token("neutral-200"),
        300: token("neutral-300"),
        400: token("neutral-400"),
        500: token("neutral-500"),
        600: token("neutral-600"),
        700: token("neutral-700"),
        800: token("neutral-800"),
        900: token("neutral-900"),
        950: token("neutral-950"),
      },
      success: {
        50: token("success-50"),
        100: token("success-100"),
        200: token("success-200"),
        300: token("success-300"),
        400: token("success-400"),
        500: token("success-500"),
        600: token("success-600"),
        700: token("success-700"),
        800: token("success-800"),
        900: token("success-900"),
        950: token("success-950"),
      },
      warning: {
        50: token("warning-50"),
        100: token("warning-100"),
        200: token("warning-200"),
        300: token("warning-300"),
        400: token("warning-400"),
        500: token("warning-500"),
        600: token("warning-600"),
        700: token("warning-700"),
        800: token("warning-800"),
        900: token("warning-900"),
        950: token("warning-950"),
      },
      error: {
        50: token("error-50"),
        100: token("error-100"),
        200: token("error-200"),
        300: token("error-300"),
        400: token("error-400"),
        500: token("error-500"),
        600: token("error-600"),
        700: token("error-700"),
        800: token("error-800"),
        900: token("error-900"),
        950: token("error-950"),
      },
      // Overlay backdrops: stays dark in both themes (use as bg-scrim/30).
      scrim: token("scrim"),
      // The danger button: the same saturated red and white text in both
      // themes. `ink` is its text, since `white` flips.
      danger: {
        DEFAULT: token("danger-default"),
        hover: token("danger-hover"),
        active: token("danger-active"),
        ink: token("danger-ink"),
      },
    },
    extend: {
      // Preflight's default border colour was gray-200; keep a bare `border`
      // a hairline instead of falling back to the text colour.
      borderColor: { DEFAULT: token("neutral-200") },
      // Focus rings with an offset (ring-offset-*) leave a gap in this colour.
      // Tailwind's fallback is #fff, which showed as a white gap in dark.
      ringOffsetColor: { DEFAULT: "rgb(var(--gs-white))" },
      // Each role is a variable in index.css, so the set follows <html lang>
      // (Thai: IBM Plex Sans Thai, Chinese: Noto Sans SC for every role).
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
        mono: ["var(--font-mono)"],
        quote: ["var(--font-quote)"],
      },
      fontSize: {
        xxs: ["10px", "14px"],
      },
      // Tailwind's shadows (and soft-lift) with their alpha scaled by
      // --gs-shadow: 1 in light (today's values), 3 in dark, where black at
      // 10% barely shows.
      boxShadow: {
        sm: "0 1px 2px 0 rgb(0 0 0 / calc(0.05 * var(--gs-shadow)))",
        DEFAULT:
          "0 1px 3px 0 rgb(0 0 0 / calc(0.1 * var(--gs-shadow))), 0 1px 2px -1px rgb(0 0 0 / calc(0.1 * var(--gs-shadow)))",
        md: "0 4px 6px -1px rgb(0 0 0 / calc(0.1 * var(--gs-shadow))), 0 2px 4px -2px rgb(0 0 0 / calc(0.1 * var(--gs-shadow)))",
        lg: "0 10px 15px -3px rgb(0 0 0 / calc(0.1 * var(--gs-shadow))), 0 4px 6px -4px rgb(0 0 0 / calc(0.1 * var(--gs-shadow)))",
        xl: "0 20px 25px -5px rgb(0 0 0 / calc(0.1 * var(--gs-shadow))), 0 8px 10px -6px rgb(0 0 0 / calc(0.1 * var(--gs-shadow)))",
        "2xl": "0 25px 50px -12px rgb(0 0 0 / calc(0.25 * var(--gs-shadow)))",
        inner: "inset 0 2px 4px 0 rgb(0 0 0 / calc(0.05 * var(--gs-shadow)))",
        "soft-lift":
          "0 10px 20px -3px rgb(0 0 0 / calc(0.05 * var(--gs-shadow)))",
      },
      transitionDuration: { ground: "150ms" },
      keyframes: {
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        fadeOut: { from: { opacity: "1" }, to: { opacity: "0" } },
        slideInRight: {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        slideOutRight: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(100%)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 700ms ease-in forwards",
        fadeInFast: "fadeIn 150ms ease-out",
        fadeInStep: "fadeIn 250ms ease-out",
        fadeInSlow: "fadeIn 1000ms ease-in forwards",
        fadeOutFast: "fadeOut 150ms ease-in forwards",
        slideInRight: "slideInRight 200ms ease-out",
        slideOutRight: "slideOutRight 200ms ease-in forwards",
      },
      height: {
        menubar: "48px",
        "main-screen": "calc(100vh - 48px)",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms")({
      strategy: "class", // Only apply styles when you use the form classes
    }),
  ],
};
