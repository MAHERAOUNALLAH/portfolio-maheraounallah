import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = path.join(root, "dist", "index.html");
const rootShell = '<div id="root"></div>';

const vite = await createServer({
  root,
  mode: "production",
  logLevel: "error",
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");
  const html = await fs.readFile(htmlPath, "utf8");

  if (!html.includes(rootShell)) {
    throw new Error("Could not find the empty #root mount point in dist/index.html");
  }

  const renderedApp = render();
  await fs.writeFile(
    htmlPath,
    html.replace(rootShell, `<div id="root">${renderedApp}</div>`),
    "utf8"
  );
  console.log(`Prerendered ${renderedApp.length.toLocaleString()} characters into dist/index.html`);
} finally {
  await vite.close();
}
