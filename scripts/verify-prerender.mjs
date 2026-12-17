import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const html = await fs.readFile(path.join(dist, "index.html"), "utf8");
const rootStart = html.indexOf('<div id="root">');
const rootEnd = html.indexOf("<noscript>", rootStart);

if (rootStart < 0 || rootEnd < 0) {
  throw new Error("Could not locate the prerendered application in dist/index.html");
}

const renderedRoot = html.slice(rootStart, rootEnd);
const jsonLdMatch = html.match(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
);
if (!jsonLdMatch) throw new Error("JSON-LD Person block is missing from dist/index.html");
const jsonLd = JSON.parse(jsonLdMatch[1]);

const checks = {
  presentation: renderedRoot.includes("Je suis en troisi\u00e8me ann\u00e9e"),
  experience: renderedRoot.includes("Devoteam") && renderedRoot.includes("Dotcom"),
  projects: renderedRoot.includes("ANMPS Chatbot") && renderedRoot.includes("Projets."),
  skills: renderedRoot.includes("React JS") && renderedRoot.includes("Three JS"),
  links:
    renderedRoot.includes("github.com/MAHERAOUNALLAH") &&
    renderedRoot.includes("linkedin.com/in/maher-aounallah"),
  oneH1: (renderedRoot.match(/<h1\b/g) ?? []).length === 1,
  visibleText: !renderedRoot.includes("opacity:0"),
  clientOnlyThree:
    !/[\"'](?:OrbitControls|ComputersCanvas|TechBallsCanvas|EarthCanvas|StarsCanvas)/.test(
      renderedRoot
    ),
  canonical: html.includes(
    'rel="canonical" href="https://portfolio-maheraounallah-4pbm3lkel-maheraounallahs-projects.vercel.app/"'
  ),
  jsonLdPerson: jsonLd["@type"] === "Person",
  sitemap: await fs.stat(path.join(dist, "sitemap.xml")).then(() => true),
  robots: await fs.stat(path.join(dist, "robots.txt")).then(() => true),
};

for (const [name, passed] of Object.entries(checks)) {
  console.log(`${passed ? "✓" : "✗"} ${name}`);
}
console.log(
  `Prerendered HTML: ${Buffer.byteLength(html).toLocaleString()} bytes; application shell: ${Buffer.byteLength(renderedRoot).toLocaleString()} bytes.`
);

if (Object.values(checks).some((passed) => !passed)) {
  process.exitCode = 1;
}
