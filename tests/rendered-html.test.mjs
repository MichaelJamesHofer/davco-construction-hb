import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../dist/client/", import.meta.url);

test("exports the finished Davco site as static HTML", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");

  assert.match(html, /<title>Davco Construction \| Huntington Beach General Contractor<\/title>/i);
  assert.match(html, /Build it right\./);
  assert.match(html, /Make it last\./);
  assert.match(html, /License #825241/);
  assert.match(html, /tel:\+17147574296/);
  assert.doesNotMatch(html, /17143694986|369-4986/);
  assert.match(html, /hello@davcoconstructionhb\.com/);
  assert.match(html, /dave@davcoconstructionhb\.com/);
  assert.match(html, /https:\/\/formsubmit\.co\/dave@davcoconstructionhb\.com/);
  assert.match(html, /name="_cc" value="hello@davcoconstructionhb\.com"/);
  assert.match(html, /Residential and commercial projects/);
  assert.match(html, /custom concrete and hardscapes/i);
  assert.match(html, /stamped finishes and/);
  assert.match(html, /pavers/);
  assert.match(html, /residential and commercial construction/i);
  assert.match(html, /Commercial Construction and Tenant Improvements/);
  assert.match(html, /Residential Remodeling and Additions/);
  assert.doesNotMatch(html, /Call Davco/);
  assert.match(html, /aria-controls="mobile-primary-nav"/);
  assert.match(html, /aria-label="Mobile navigation"/);
  assert.match(html, /Call \(714\) 757-4296/);
  assert.match(html, /href="#services" data-scroll-link/);
  assert.match(html, /service-remodel/);
  assert.match(html, /service-full-build\.webp|service-build/);
  assert.match(html, /service-concrete/);
  assert.match(html, /application\/ld\+json/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("includes every file required by GitHub Pages", async () => {
  await Promise.all([
    access(new URL("404.html", outputRoot)),
    access(new URL("CNAME", outputRoot)),
    access(new URL(".nojekyll", outputRoot)),
    access(new URL("davco-logo.png", outputRoot)),
    access(new URL("hero-coastal-build.webp", outputRoot)),
    access(new URL("service-remodel.webp", outputRoot)),
    access(new URL("service-full-build.webp", outputRoot)),
    access(new URL("service-commercial.webp", outputRoot)),
    access(new URL("service-concrete.webp", outputRoot)),
    access(new URL("statement-build.webp", outputRoot)),
    access(new URL("og.png", outputRoot)),
  ]);

  const cname = await readFile(new URL("CNAME", outputRoot), "utf8");
  assert.equal(cname, "davcoconstructionhb.com\n");
});
