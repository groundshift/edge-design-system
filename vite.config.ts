import { copyFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import svgr from "vite-plugin-svgr";

/** GitHub Pages has no rewrites, so each page gets its own index.html. */
const PAGES = ["mono", "classic"];
const pageCopies = (): Plugin => ({
  name: "edge-page-copies",
  apply: "build",
  closeBundle() {
    for (const page of PAGES) {
      mkdirSync(`dist/${page}`, { recursive: true });
      copyFileSync("dist/index.html", `dist/${page}/index.html`);
    }
  },
});

export default defineConfig(({ command, isPreview }) => ({
  // The repository name, because Pages serves at /<repo>/. Set BASE_PATH=/
  // for a custom domain.
  base:
    process.env.BASE_PATH ??
    (command === "build" || isPreview ? "/edge-design-system/" : "/"),
  plugins: [
    react(),
    svgr({ svgrOptions: { exportType: "default" }, include: "**/*.svg" }),
    pageCopies(),
  ],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
}));
