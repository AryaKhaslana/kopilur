import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three") || id.includes("node_modules\\three")) {
            return "three";
          }
          if (
            id.includes("node_modules/gsap") ||
            id.includes("node_modules\\gsap") ||
            id.includes("node_modules/lenis") ||
            id.includes("node_modules\\lenis")
          ) {
            return "motion";
          }
        },
      },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
  },
});
