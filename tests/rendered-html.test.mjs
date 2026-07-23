import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../dist/client/", import.meta.url);

test("exports the finished Davco site as static HTML", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");

  assert.match(html, /<title>Davco Construction \| Huntington Beach General Contractor<\/title>/i);
  assert.match(html, /Build it right\./);
  assert.match(html, /Make it last\./);
  assert.match(html, /Licensed General Contractor/);
  assert.match(html, /CSLB #825241/);
  assert.match(html, /https:\/\/cslb\.ca\.gov\/OnlineServices\/CheckLicenseII\/LicenseDetail\.aspx\?LicNum=825241/);
  assert.doesNotMatch(html, /bonded/i);
  assert.match(html, /tel:\+17147574296/);
  assert.doesNotMatch(html, /17143694986|369-4986/);
  assert.match(html, /hello@davcoconstructionhb\.com/);
  assert.match(html, /dave@davcoconstructionhb\.com/);
  assert.match(html, /https:\/\/formsubmit\.co\/dave@davcoconstructionhb\.com/);
  assert.match(html, /name="_cc" value="hello@davcoconstructionhb\.com"/);
  assert.match(html, /name="contact_authorization"/);
  assert.match(html, /submitting this form does not create a[\s\S]*construction contract or reserve a project date/i);
  assert.match(html, /Submissions are processed by FormSubmit and delivered to Davco/);
  assert.match(html, /href="\/website-terms\/"/);
  assert.match(html, /href="\/privacy\/"/);
  assert.match(html, /data-analytics-settings/);
  assert.match(html, /G-TEST123456/);
  assert.doesNotMatch(html, /G-XXXXXXXXXX|G-PLACEHOLDER/i);
  assert.doesNotMatch(
    html,
    /<script[^>]+src=["']https:\/\/www\.googletagmanager\.com\/gtag\/js/i,
  );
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

test("exports complete website terms", async () => {
  const html = await readFile(new URL("website-terms/index.html", outputRoot), "utf8");

  assert.match(html, /<title>Website Terms \| Davco Construction<\/title>/i);
  assert.match(html, /Effective[\s\S]*July 22, 2026/);
  assert.match(html, /David Wayne Gregory/);
  assert.match(html, /18766 Club Lane/);
  assert.match(html, /CSLB #825241/);
  assert.match(html, /https:\/\/cslb\.ca\.gov\/OnlineServices\/CheckLicenseII\/LicenseDetail\.aspx\?LicNum=825241/);
  assert.match(html, /No Construction Contract Is Formed Online/);
  assert.match(html, /does not bind either party/);
  assert.match(html, /These Website Terms do not require arbitration/);
  assert.match(html, /Google Analytics provides limited site measurement/);
  assert.doesNotMatch(html, /\bindemnif/i);
  assert.doesNotMatch(html, /limitation of liability|damages cap/i);
  assert.doesNotMatch(html, /bonded/i);
});

test("exports an accurate privacy notice", async () => {
  const html = await readFile(new URL("privacy/index.html", outputRoot), "utf8");

  assert.match(html, /<title>Privacy Notice \| Davco Construction<\/title>/i);
  assert.match(html, /Effective[\s\S]*July 22, 2026/);
  assert.match(html, /static website published through GitHub Pages/i);
  assert.match(html, /FormSubmit may also process form contents/i);
  assert.match(html, /Google Analytics 4/);
  assert.match(html, /Google tag stays off unless you accept analytics/i);
  assert.match(html, /Davco does not send the contents of project forms/i);
  assert.match(html, /Analytics choices/);
  assert.match(html, /does not sell or share personal information/i);
  assert.match(html, /does not sell personal information/i);
  assert.match(html, /California Privacy Rights/);
  assert.match(html, /18766 Club Lane/);
  assert.match(html, /https:\/\/cslb\.ca\.gov\/OnlineServices\/CheckLicenseII\/LicenseDetail\.aspx\?LicNum=825241/);
  assert.doesNotMatch(html, /bonded/i);
});

test("includes every file required by GitHub Pages", async () => {
  await Promise.all([
    access(new URL("404.html", outputRoot)),
    access(new URL("website-terms/index.html", outputRoot)),
    access(new URL("privacy/index.html", outputRoot)),
    access(new URL("CNAME", outputRoot)),
    access(new URL(".nojekyll", outputRoot)),
    access(new URL("davco-logo.png", outputRoot)),
    access(new URL("davco-logo.webp", outputRoot)),
    access(new URL("hero-coastal-build.webp", outputRoot)),
    access(new URL("service-remodel.webp", outputRoot)),
    access(new URL("service-full-build.webp", outputRoot)),
    access(new URL("service-commercial.webp", outputRoot)),
    access(new URL("service-concrete.webp", outputRoot)),
    access(new URL("statement-build.webp", outputRoot)),
    access(new URL("og.png", outputRoot)),
    access(new URL("robots.txt", outputRoot)),
    access(new URL("sitemap.xml", outputRoot)),
  ]);

  const cname = await readFile(new URL("CNAME", outputRoot), "utf8");
  assert.equal(cname, "davcoconstructionhb.com\n");

  const robots = await readFile(new URL("robots.txt", outputRoot), "utf8");
  assert.match(robots, /Sitemap: https:\/\/davcoconstructionhb\.com\/sitemap\.xml/);

  const sitemap = await readFile(new URL("sitemap.xml", outputRoot), "utf8");
  assert.match(sitemap, /https:\/\/davcoconstructionhb\.com\//);
  assert.match(sitemap, /https:\/\/davcoconstructionhb\.com\/privacy\//);

  const logo = await readFile(new URL("davco-logo.png", outputRoot));
  assert.equal(logo.readUInt32BE(16), 996);
  assert.equal(logo.readUInt32BE(20), 747);

  const socialCard = await readFile(new URL("og.png", outputRoot));
  assert.equal(socialCard.readUInt32BE(16), 1200);
  assert.equal(socialCard.readUInt32BE(20), 630);
});
