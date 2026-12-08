// Use compact references when a mask moves. Interpolating an embedded data URL
// into a CSS property otherwise copies the entire painting on every style pass.
const folioMedia = {
  url: source => source,
  styles: Object.fromEntries(Array.from(
    document.getElementById("folio-media").sheet.cssRules[0].style,
    key => [key, document.getElementById("folio-media").sheet.cssRules[0].style.getPropertyValue(key).trim().slice(5, -2)]
  ))
};
