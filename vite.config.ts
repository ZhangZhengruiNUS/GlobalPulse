import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const base = process.env.GLOBALPULSE_BASE ?? "/";

export default defineConfig({
  plugins: [react()],
  publicDir: "site",
  base,
  build: {
    outDir: "dist",
    sourcemap: true
  }
});
