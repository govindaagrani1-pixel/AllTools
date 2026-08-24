import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          supabase: ["@supabase/supabase-js"],
          pdf: ["pdf-lib"],
          pdfjs: ["pdfjs-dist"],
          image: ["exifr"],
          qrcode: ["qrcode"],
        },
      },
    },
  },
});
