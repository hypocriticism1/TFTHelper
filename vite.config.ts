import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { host: "127.0.0.1", port: 5173, strictPort: true },
  preview: { host: "127.0.0.1", port: 4173, strictPort: true },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("src/data/seasons/set15")) return "season-set15";
          if (id.includes("src/data/seasons/set16")) return "season-set16";
          if (id.includes("src/data/seasons/set17")) return "season-set17";
          if (id.includes("src/data/seasons/set19") || id.includes("src/data/set19")) return "season-set19";
          if (id.includes("src/data/pseudoPublic")) return "pseudo-public";
          return undefined;
        },
      },
    },
  },
});
