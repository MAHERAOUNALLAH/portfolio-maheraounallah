import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/** Every file in public/docs and public/photos, e.g. "docs/cv-classique.pdf". */
const listPublicFiles = () =>
  ["docs", "photos"].flatMap((dir) => {
    const abs = path.resolve("public", dir);
    if (!fs.existsSync(abs)) return [];
    return fs.readdirSync(abs).map((name) => `${dir}/${name}`);
  });

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Lets the site hide a document or a photo card that has not been added yet.
    // Read when `npm run dev` / `npm run build` starts.
    __PUBLIC_FILES__: JSON.stringify(listPublicFiles()),
  },
  build: {
    rollupOptions: {
      output: {
        // Three.js et les libs lourdes dans des chunks séparés, mis en cache par le navigateur
        manualChunks: {
          three: ["three"],
          r3f: ["@react-three/fiber", "@react-three/drei"],
          vendor: ["react", "react-dom", "framer-motion"],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
});
