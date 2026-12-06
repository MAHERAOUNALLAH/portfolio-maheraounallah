import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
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
