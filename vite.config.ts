import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/",
  build: {
    outDir: "dist",
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
  publicDir: 'public',
  // Ensure SPA routing works in preview mode
  preview: {
    port: 3000,
    strictPort: true,
  },
  // Add explicit spa option for better compatibility
  appType: 'spa'
});
