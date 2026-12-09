const { chromium } = require("playwright-core");
const fs = require("fs");
const path = require("path");
const { PNG } = require("pngjs");
const pixelmatch = require("pixelmatch").default || require("pixelmatch");

const EXE = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const root = path.join(__dirname, "fidelity");
const targets = {
  source: "https://threeui.com/landing-pages/folvra.html",
  local: "http://localhost:4181/",
};
const shots = {
  desktop: [
    [0, "hero"],
    [3193, "ledger"],
    [6465, "methods"],
    [8731, "edition"],
    [11677, "contact"],
  ],
  mobile: [
    [0, "hero"],
    [2600, "ledger"],
    [7800, "cash"],
    [11200, "contact"],
  ],
};

(async () => {
  const browser = await chromium.launch({ executablePath: EXE, headless: true });
  const errors = {};
  for (const [label, url] of Object.entries(targets)) {
    const dir = path.join(root, label);
    fs.mkdirSync(dir, { recursive: true });
    errors[label] = [];
    for (const [vp, width, height] of [
      ["desktop", 1440, 900],
      ["mobile", 390, 844],
    ]) {
      const page = await browser.newPage({ viewport: { width, height } });
      page.on("pageerror", (e) => errors[label].push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors[label].push(m.text().slice(0, 120));
      });
      page.on("response", (r) => {
        if (r.status() >= 400) errors[label].push(r.status() + " " + r.url());
      });
      await page.goto(url, { waitUntil: "networkidle", timeout: 90000 });
      await page.waitForTimeout(3800);
      await page.mouse.move(5, 5);
      let cur = 0;
      for (const [pos, name] of shots[vp]) {
        const steps = Math.max(1, Math.ceil(Math.abs(pos - cur) / 600));
        for (let i = 1; i <= steps; i++) {
          await page.evaluate(
            (v) => {
              document.querySelector(".page").scrollTop = v;
            },
            cur + ((pos - cur) * i) / steps,
          );
          await page.waitForTimeout(110);
        }
        cur = pos;
        await page.waitForTimeout(3800);
        await page.screenshot({ path: path.join(dir, `${vp}-${name}.png`) });
      }
      await page.close();
    }
  }
  await browser.close();

  const rows = [];
  for (const vp of Object.keys(shots)) {
    for (const [, name] of shots[vp]) {
      const f = `${vp}-${name}.png`;
      const a = PNG.sync.read(fs.readFileSync(path.join(root, "source", f)));
      const b = PNG.sync.read(fs.readFileSync(path.join(root, "local", f)));
      const d = new PNG({ width: a.width, height: a.height });
      const n = pixelmatch(a.data, b.data, d.data, a.width, a.height, { threshold: 0.12 });
      rows.push(`${f}  ${((n / (a.width * a.height)) * 100).toFixed(2)}%`);
    }
  }
  console.log("errors", JSON.stringify(errors));
  console.log(rows.join("\n"));
})();
