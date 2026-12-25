/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Served from https://abhishek-tiwari-016.github.io/Portfolio/ on GitHub Pages.
// Override with BASE_PATH=/ when deploying to a custom domain or root host.
export default defineConfig({
  base: process.env.BASE_PATH ?? "/Portfolio/",
  plugins: [react(), tailwindcss()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
  },
});
