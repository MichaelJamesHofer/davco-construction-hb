import { copyFile, mkdir, writeFile } from "node:fs/promises";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("static-export", Date.now().toString());
const { default: worker } = await import(workerUrl.href);

const environment = {
    ASSETS: {
      fetch: async () => new Response("Not found", { status: 404 }),
    },
  };
const executionContext = {
    waitUntil() {},
    passThroughOnException() {},
  };
const outputRoot = new URL("../dist/client/", import.meta.url);
const pages = [
  { pathname: "/", output: "index.html" },
  { pathname: "/website-terms", output: "website-terms/index.html" },
  { pathname: "/privacy", output: "privacy/index.html" },
];

async function renderPage({ pathname, output }) {
  const response = await worker.fetch(
    new Request(new URL(pathname, "https://davcoconstructionhb.com"), {
      headers: { accept: "text/html" },
    }),
    environment,
    executionContext,
  );

  if (!response.ok) {
    throw new Error(`Static render failed for ${pathname} with status ${response.status}`);
  }

  const html = await response.text();
  const outputUrl = new URL(output, outputRoot);
  await mkdir(new URL("./", outputUrl), { recursive: true });
  await writeFile(outputUrl, html);
  return html;
}

await mkdir(outputRoot, { recursive: true });
const renderedPages = new Map();
for (const page of pages) {
  renderedPages.set(page.pathname, await renderPage(page));
}

await Promise.all([
  writeFile(new URL("404.html", outputRoot), renderedPages.get("/")),
  writeFile(new URL("CNAME", outputRoot), "davcoconstructionhb.com\n"),
  writeFile(new URL(".nojekyll", outputRoot), ""),
]);

await copyFile(
  new URL("../public/og.png", import.meta.url),
  new URL("og.png", outputRoot),
);

console.log("Static site exported to dist/client");
