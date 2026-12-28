// End-to-end checks for the live behaviour of this demo site.
// Run: npm run build && npm run test:e2e   (or: npm run test:e2e -- <deployed url>)
import { startSite, launch, runner, skipLinkShows } from "./harness.mjs";
const { base: BASE, stop } = await startSite("/soft-hour-photography/");
const b = await launch(); const { t, ok, done } = runner();

const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
const errors = [];
p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
p.on("pageerror", (e) => errors.push(e.message));
await p.goto(BASE, { waitUntil: "load" });
await p.waitForSelector("h1");

await t("title and single h1", async () => {
  ok((await p.title()).startsWith("Soft Hour"), await p.title());
  ok((await p.locator("h1").count()) === 1, "h1 count");
});
await t("skip link visible on first Tab", async () => ok(await skipLinkShows(p), "skip link not focused or still off screen"));
await t("anchor links point to existing sections", async () => {
  const hrefs = await p.$$eval("a[href^='#']", (as) => as.map((a) => a.getAttribute("href")));
  for (const h of hrefs) ok(await p.locator(h).count() === 1, "missing " + h);
});
await t("all images load (incl. lazy)", async () => {
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); });
  await p.waitForTimeout(800);
  const broken = await p.$$eval("img", (imgs) => imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src));
  ok(broken.length === 0, broken.join(", "));
});
await t("portfolio grid has no orphan row", async () => {
  const tops = await p.$$eval("#portfolio li", (lis) => lis.map((l) => Math.round(l.getBoundingClientRect().bottom)));
  const max = Math.max(...tops);
  ok(tops.filter((x) => x === max).length >= 2 || tops.length === 1, "bottoms " + tops.join(","));
});
await t("lightbox: opens, arrows, Esc, focus returns", async () => {
  const tiles = p.locator("#portfolio li button");
  await tiles.nth(1).click();
  await p.waitForSelector("[role=dialog]");
  const cap1 = await p.textContent("figcaption");
  ok(cap1.startsWith("2 / 6"), cap1);
  await p.keyboard.press("ArrowRight");
  ok((await p.textContent("figcaption")).startsWith("3 / 6"), "next");
  await p.keyboard.press("ArrowLeft"); await p.keyboard.press("ArrowLeft"); await p.keyboard.press("ArrowLeft");
  ok((await p.textContent("figcaption")).startsWith("6 / 6"), "wrap");
  await p.keyboard.press("Escape");
  await p.waitForTimeout(300);
  ok((await p.locator("[role=dialog]").count()) === 0, "closed");
  const label = await p.evaluate(() => document.activeElement.getAttribute("aria-label"));
  ok(label && label.includes("Home office"), "focus " + label);
});
await t("form: empty submit -> 3 errors, focus name", async () => {
  await p.click("button[type=submit]");
  ok((await p.locator(".field-error").count()) === 3, "errors");
  ok((await p.evaluate(() => document.activeElement.id)) === "name", "focus");
});
await t("form: bad email, then fix clears", async () => {
  await p.fill("#name", "Mila de Vries");
  await p.fill("#email", "mila@");
  await p.fill("#message", "Two-bedroom holiday flat in Lisbon, early May.");
  await p.selectOption("#type", { index: 3 });
  await p.click("button[type=submit]");
  ok((await p.locator(".field-error").count()) === 1, "one");
  ok((await p.evaluate(() => document.activeElement.id)) === "email", "focus email");
  await p.fill("#email", "mila@example.com");
  ok((await p.locator(".field-error").count()) === 0, "cleared");
});
await t("form: success, focus, reset", async () => {
  await p.click("button[type=submit]");
  await p.waitForSelector("text=Thank you, Mila");
  ok((await p.evaluate(() => document.activeElement.textContent)).includes("Thank you"), "focus thanks");
  await p.click("text=Send another request");
  ok((await p.inputValue("#name")) === "" && (await p.inputValue("#type")) === "", "reset");
  ok((await p.evaluate(() => document.activeElement.id)) === "name", "focus name");
});
await t("no console errors", async () => ok(errors.length === 0, errors.join(" | ")));
await ctx.close();

const m = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const mp = await m.newPage();
await mp.goto(BASE, { waitUntil: "load" });
await mp.waitForSelector("h1");
await t("mobile: no horizontal overflow", async () => {
  const w = await mp.evaluate(() => document.documentElement.scrollWidth);
  ok(w <= 390, "scrollWidth " + w);
});
await t("mobile: menu aria-expanded, Esc closes, focus returns", async () => {
  await mp.click("#menu-button");
  ok((await mp.getAttribute("#menu-button", "aria-expanded")) === "true", "expanded");
  await mp.keyboard.press("Escape");
  ok((await mp.locator("#mobile-menu").count()) === 0, "closed");
  ok((await mp.evaluate(() => document.activeElement.id)) === "menu-button", "focus");
});
await t("mobile: menu link navigates and closes", async () => {
  await mp.click("#menu-button");
  await mp.click("#mobile-menu >> text=Services");
  await mp.waitForTimeout(1800);
  ok((await mp.locator("#mobile-menu").count()) === 0, "closed");
  const top = await mp.$eval("#services", (s) => s.getBoundingClientRect().top);
  ok(Math.abs(top - 80) < 30, "top " + top);
});
await t("mobile: touch targets >= 44px", async () => {
  const small = await mp.$$eval("a, button, select", (els) =>
    els.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.height < 44 && !e.textContent.includes("Skip"); })
       .map((e) => `${e.textContent.trim().slice(0, 20)} ${Math.round(e.getBoundingClientRect().height)}`));
  ok(small.length === 0, small.join(", "));
});
await m.close();

const rm = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const rp = await rm.newPage();
await rp.goto(BASE, { waitUntil: "load" });
await t("reduced motion: hero visible immediately", async () => {
  await rp.waitForSelector("h1");
  await rp.waitForTimeout(100);
  ok((await rp.$eval("h1", (h) => getComputedStyle(h).opacity)) === "1", "opacity");
});
await rm.close();
await b.close(); stop(); done();
