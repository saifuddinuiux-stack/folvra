const { chromium } = require("playwright-core");
const fs = require("fs");
const path = require("path");
const EXE = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

(async () => {
  const browser = await chromium.launch({ executablePath: EXE, headless: true });
  const results = [];
  for (const [label, url] of [
    ["cloudflare", "https://folvra.pages.dev/"],
    ["github", "https://saifuddinuiux-stack.github.io/folvra/"],
  ]) {
    for (const [vp, width, height] of [
      ["desktop", 1440, 900],
      ["mobile", 390, 844],
    ]) {
      const page = await browser.newPage({ viewport: { width, height } });
      const errors = [];
      page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push("console: " + m.text().slice(0, 140));
      });
      page.on("response", (r) => {
        if (r.status() >= 400) errors.push(r.status() + " " + r.url());
      });
      const res = await page.goto(url, { waitUntil: "networkidle", timeout: 90000 });
      await page.waitForTimeout(4000);
      const state = await page.evaluate(() => ({
        title: document.title,
        scrollHeight: document.querySelector(".page")?.scrollHeight,
        images: document.images.length,
        broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length,
        canvases: document.querySelectorAll("canvas").length,
        hasLoco: document.documentElement.classList.contains("has-locomotive"),
        scripts: [...document.scripts].map((s) => s.getAttribute("src")).filter(Boolean),
        css: [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href")),
        mediaResolved: (() => {
          try {
            return folioMedia.styles["--folio-asset-3"].includes("/assets/media/");
          } catch {
            return false;
          }
        })(),
      }));
      results.push({ label, vp, http: res.status(), state, errors: errors.slice(0, 6) });
      await page.close();
    }
  }
  console.log(JSON.stringify(results, null, 2));
  await browser.close();
})();
