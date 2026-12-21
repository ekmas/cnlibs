// The site header's divider sits on the header border's tile grid, which
// takes measuring the header and the name before it (see HeaderDivider in
// components/site-header-bar.tsx). Measured only once React ran, the name's
// gaps widened a few pixels after the first paint and the section links
// jumped. So the root layout also runs this, from its source, in an early
// script, as soon as the parser has added the divider, before the page paints;
// HeaderDivider runs it again after layout changes.

/**
 * Widens or narrows the two gaps around the name's "/" (--brand-gap, by at
 * most a quarter of a tile each) to land the divider on the nearest tile
 * column, and makes the divider one tile wide. Self-contained (no imports,
 * no outer names): EARLY_HEADER_SCRIPT inlines its source.
 */
export function snapHeaderDivider(divider: HTMLElement): void {
  const header = divider.parentElement;
  const brand = divider.previousElementSibling as HTMLElement | null;
  if (!header) {
    return;
  }
  // The header pads its content by one frame pixel.
  const pixel = Number.parseFloat(getComputedStyle(header).paddingTop);
  const box = header.getBoundingClientRect();
  // Where it's hidden, the name keeps its own gaps.
  if (!(brand && pixel) || box.width === 0 || divider.offsetWidth === 0) {
    brand?.style.removeProperty("--brand-gap");
    return;
  }
  const tileWidth = box.width / Math.max(1, Math.round(box.width / pixel));
  const current = Number.parseFloat(
    brand.style.getPropertyValue("--brand-gap") || "0"
  );
  // Where the divider starts with the name's own gaps (two of them).
  const nameBox = brand.getBoundingClientRect();
  const space = divider.getBoundingClientRect().left - nameBox.right;
  const natural = nameBox.right - 2 * current + space - box.left;
  const column = Math.round(natural / tileWidth) * tileWidth;
  brand.style.setProperty("--brand-gap", `${(column - natural) / 2}px`);
  divider.style.setProperty("--divider-width", `${tileWidth}px`);
}

// Watches the page being parsed and snaps the divider the moment it exists:
// a mutation observer's callback runs right after the parser's batch that
// added it, before the next paint.
export const EARLY_HEADER_SCRIPT = `(function(snap){function run(){var d=document.querySelector("[data-header-divider]");if(!d)return false;snap(d);return true}if(run())return;var o=new MutationObserver(function(){if(run())o.disconnect()});o.observe(document.documentElement,{childList:true,subtree:true});document.addEventListener("DOMContentLoaded",function(){o.disconnect()})})(${snapHeaderDivider.toString()})`;
