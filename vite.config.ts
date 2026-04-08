import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function resolveBase() {
  if (process.env.GLOBALPULSE_BASE) {
    return process.env.GLOBALPULSE_BASE;
  }

  if (process.env.GITHUB_ACTIONS === "true") {
    const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
    if (repository) {
      return `/${repository}/`;
    }
  }

  return "/";
}

export default defineConfig({
  plugins: [react()],
  publicDir: "site",
  base: resolveBase(),
  build: {
    outDir: "dist",
    sourcemap: true
  }
});
