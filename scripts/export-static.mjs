import { copyFile, mkdir, writeFile } from "node:fs/promises";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("static-export", Date.now().toString());
const { default: worker } = await import(workerUrl.href);

const response = await worker.fetch(
  new Request("https://davcoconstructionhb.com/", {
    headers: { accept: "text/html" },
  }),
  {
    ASSETS: {
      fetch: async () => new Response("Not found", { status: 404 }),
    },
  },
  {
    waitUntil() {},
    passThroughOnException() {},
  },
);

if (!response.ok) {
  throw new Error(`Static render failed with status ${response.status}`);
}

const html = await response.text();
const outputRoot = new URL("../dist/client/", import.meta.url);

await mkdir(outputRoot, { recursive: true });
await Promise.all([
  writeFile(new URL("index.html", outputRoot), html),
  writeFile(new URL("404.html", outputRoot), html),
  writeFile(new URL("CNAME", outputRoot), "davcoconstructionhb.com\n"),
  writeFile(new URL(".nojekyll", outputRoot), ""),
]);

await copyFile(
  new URL("../public/og.png", import.meta.url),
  new URL("og.png", outputRoot),
);

console.log("Static site exported to dist/client");
