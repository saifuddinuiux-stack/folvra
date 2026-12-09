// Use compact references when a mask moves. Interpolating an embedded data URL
// into a CSS property otherwise copies the entire painting on every style pass.
// Values are declared in media.css; resolve them against that stylesheet (or
// the document, if inlined) so the build works at a domain root and under a
// sub-path (GitHub Pages).
const folioMedia = (() => {
  const link = document.getElementById("folio-media");
  const rule = link.sheet.cssRules[0].style;
  const base = link.href || document.baseURI;
  const styles = Object.fromEntries(
    Array.from(rule, (key) => {
      const raw = rule.getPropertyValue(key).trim();
      const match = raw.match(/^url\((["']?)(.*?)\1\)$/);
      return [key, match ? new URL(match[2], base).href : raw];
    }),
  );
  return { url: (source) => source, styles };
})();
