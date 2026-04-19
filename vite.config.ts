import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { defineConfig } from "vite";

/** Figma Make 的 `figma:asset/...` 在本地用占位图替代 */
function figmaAssetFallback(): Plugin {
  const placeholder = "/figma-placeholder.svg";
  const prefix = "\0figma-asset:";
  return {
    name: "figma-asset-fallback",
    resolveId(id) {
      if (id.startsWith("figma:asset/")) return prefix + id.slice("figma:asset/".length);
    },
    load(id) {
      if (id.startsWith(prefix)) {
        return `export default ${JSON.stringify(placeholder)}`;
      }
    },
  };
}

export default defineConfig({
  plugins: [figmaAssetFallback(), react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
});
