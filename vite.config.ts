import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  worker: {
    rolldownOptions: {
      platform: "neutral",
      output: { minify: false },
    },
  },
});
