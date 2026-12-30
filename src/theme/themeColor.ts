/**
 * A theme colour for places a class can't reach (inline styles, SVG props,
 * chart and React Flow props): reads the --gs-* variable, so it follows the
 * light / dark theme. E.g. themeColor("neutral-900"), themeColor("white").
 */
export const themeColor = (token: string) => `rgb(var(--gs-${token}))`;
