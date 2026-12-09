import fs from "node:fs";
import path from "node:path";
import { transform } from "esbuild";

const dist = path.resolve("dist");
const report = [];

async function minifyDir(dir, loader, ext) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir)) {
    const file = path.join(dir, entry);
    if (!fs.statSync(file).isFile() || path.extname(entry) !== ext) continue;
    const before = fs.readFileSync(file, "utf8");
    const result = await transform(before, {
      loader,
      minify: true,
      target: loader === "js" ? "es2020" : undefined,
      legalComments: "none",
    });
    fs.writeFileSync(file, result.code);
    report.push({
      file: path.relative(dist, file).replace(/\\/g, "/"),
      before: before.length,
      after: result.code.length,
    });
  }
}

await minifyDir(path.join(dist, "scripts"), "js", ".js");

// Styles are inlined into the generated HTML; do not ship a second copy.
fs.rmSync(path.join(dist, "styles"), { recursive: true, force: true });

// Media is content-addressed, so it never changes under the same URL.
fs.writeFileSync(
  path.join(dist, "_headers"),
  [
    "/assets/*",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/*",
    "  X-Content-Type-Options: nosniff",
    "  Referrer-Policy: strict-origin-when-cross-origin",
    "  X-Frame-Options: SAMEORIGIN",
    "",
  ].join("\n"),
);

const totalBefore = report.reduce((a, r) => a + r.before, 0);
const totalAfter = report.reduce((a, r) => a + r.after, 0);
for (const r of report) {
  console.log(
    `${r.file.padEnd(24)} ${(r.before / 1024).toFixed(0).padStart(5)} KB → ${(r.after / 1024).toFixed(0).padStart(4)} KB`,
  );
}
console.log(
  `minified ${report.length} files: ${(totalBefore / 1024).toFixed(0)} KB → ${(totalAfter / 1024).toFixed(0)} KB`,
);
