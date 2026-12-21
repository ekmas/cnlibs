// Turns CSS text into the nested object a registry item's `css` field takes
// (selectors and at-rules as keys, declarations as prop/value pairs), for
// the items built on request (app/r/pixel-styles, app/r/textures). It reads
// the compact CSS this app generates, not CSS in general: no comments, and
// braces and semicolons only inside quotes or parentheses (data-URI masks).

const WHITESPACE = /\s+/g;

export interface CssObject {
  [key: string]: string | CssObject;
}

function addRule(target: CssObject, key: string, value: CssObject) {
  const existing = target[key];
  // A selector repeated in one block merges, as the cascade would.
  target[key] =
    existing && typeof existing === "object"
      ? { ...existing, ...value }
      : value;
}

function addDeclaration(target: CssObject, text: string) {
  const declaration = text.trim();
  if (!declaration) {
    return;
  }
  const colon = declaration.indexOf(":");
  if (colon <= 0) {
    return;
  }
  target[declaration.slice(0, colon).trim()] = declaration
    .slice(colon + 1)
    .trim();
}

// Where the next ";", "{" or "}" outside quotes and parentheses is.
function nextBoundary(css: string, from: number): number {
  let quote = "";
  let depth = 0;
  for (let index = from; index < css.length; index += 1) {
    const char = css.charAt(index);
    if (quote) {
      if (char === quote) {
        quote = "";
      }
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === "(") {
      depth += 1;
    } else if (char === ")") {
      depth -= 1;
    } else if (depth === 0 && (char === ";" || char === "{" || char === "}")) {
      return index;
    }
  }
  return css.length;
}

// A block's declarations and nested rules, up to its closing brace; returns
// the block and where that brace is.
function parseBlock(css: string, start: number): [CssObject, number] {
  const block: CssObject = {};
  let index = start;
  while (index < css.length) {
    const end = nextBoundary(css, index);
    const text = css.slice(index, end);
    const char = css.charAt(end);
    if (char === "{") {
      const [inner, close] = parseBlock(css, end + 1);
      addRule(block, text.trim().replace(WHITESPACE, " "), inner);
      index = close + 1;
    } else {
      addDeclaration(block, text);
      if (char === "}") {
        return [block, end];
      }
      index = end + 1;
    }
  }
  return [block, index];
}

/** The CSS as a registry item's `css` object. */
export function cssToObject(css: string): CssObject {
  return parseBlock(css, 0)[0];
}
