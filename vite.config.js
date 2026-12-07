import fs from "node:fs";
import path from "node:path";
import { createServer, defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

/** Folders of public/ whose files the site checks before showing a card. */
const CHECKED_DIRS = [
  "docs",
  "photos",
  "videos",
  "certificates",
  "activities",
  "creative",
  "projects",
];

/** Every file in those folders, sub-folders included, e.g. "activities/nuit-info/memoria-hall.jpg". */
const listFiles = (dir) => {
  const abs = path.resolve("public", dir);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs, { withFileTypes: true }).flatMap((entry) => {
    const rel = `${dir}/${entry.name}`;
    return entry.isDirectory() ? listFiles(rel) : [rel];
  });
};
const listPublicFiles = () => CHECKED_DIRS.flatMap(listFiles);

/**
 * Local only: serves api/chat.ts (the chatbot's serverless function) at /api/chat during
 * `npm run dev` and `npm run preview`, like Vercel does in production.
 * LLM_API_KEY / LLM_MODEL are read from .env.local into the Node process only: they have
 * no VITE_ prefix, so Vite never puts them in the page.
 */
const chatApiDev = () => {
  let mode = "development";
  let loader; // a Vite server that can load the TypeScript function

  const handle = async (req, res) => {
    try {
      for (const [k, v] of Object.entries(loadEnv(mode, process.cwd(), "LLM_")))
        if (process.env[k] === undefined) process.env[k] = v;

      const { handleChat } = await loader.ssrLoadModule("/api/chat.ts");
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers))
        if (typeof v === "string") headers.set(k, v);
      if (!headers.has("x-real-ip"))
        headers.set("x-real-ip", req.socket.remoteAddress ?? "local");
      const request = new Request(`http://${req.headers.host}/api/chat`, {
        method: req.method,
        headers,
        body: ["GET", "HEAD"].includes(req.method) ? undefined : Buffer.concat(chunks),
      });

      const response = await handleChat(request);
      res.statusCode = response.status;
      response.headers.forEach((v, k) => res.setHeader(k, v));
      if (!response.body) return res.end();
      const reader = response.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(value);
      }
      res.end();
    } catch (err) {
      console.error("api/chat (local):", err?.message);
      if (!res.headersSent) res.statusCode = 500;
      res.end();
    }
  };

  return {
    name: "chat-api-dev",
    configResolved(config) {
      mode = config.mode;
    },
    configureServer(server) {
      loader = server;
      server.middlewares.use("/api/chat", handle);
    },
    async configurePreviewServer(server) {
      loader = await createServer({
        configFile: false,
        logLevel: "silent",
        server: { middlewareMode: true, hmr: false },
        appType: "custom",
      });
      server.httpServer?.on("close", () => loader.close());
      server.middlewares.use("/api/chat", handle);
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), chatApiDev()],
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
