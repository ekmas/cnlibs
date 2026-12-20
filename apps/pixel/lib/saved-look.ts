// The site's saved look (Pixel settings and the /theme theme) lives in
// localStorage, which the server can't read, so the server renders the
// defaults and React only knows the saved look once it hydrates: the page
// used to paint in the default look, then switch. Instead, the client caches
// what it applied (the settings' CSS, the theme's variables), and two tiny
// scripts in the root layout, which run while the page is parsed, before its
// first paint, apply that cache. Once React has the saved look itself, it
// takes over and drops the early copy.

export const PIXEL_STYLE_ID = "pixel-settings";
export const SAVED_PIXEL_STYLE_ID = "pixel-settings-saved";
const PIXEL_CSS_KEY = "8bit-pixel-css";
const THEME_VARS_KEY = "8bit-theme-vars";

interface SavedPixelLook {
  css: string;
  /** The picked font's files, preloaded early so its text doesn't swap. */
  fonts: string[];
}

export interface SavedThemeVars {
  dark: Record<string, string>;
  light: Record<string, string>;
  radius?: string;
}

function save(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable (private mode); only the early copy is lost.
  }
}

export function savePixelLook(look: SavedPixelLook) {
  save(PIXEL_CSS_KEY, look);
}

export function saveThemeVars(vars: SavedThemeVars) {
  save(THEME_VARS_KEY, vars);
}

// Runs right after the server's <style id="pixel-settings"> (the defaults):
// if the cached CSS differs, it goes in a style of its own and the
// defaults' sheet is switched off (a DOM property, so hydration doesn't see
// it; React rewriting the style's text makes a fresh, enabled sheet).
export const EARLY_PIXEL_SCRIPT = `(function(){try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(PIXEL_CSS_KEY)})||"null"),d=document.getElementById(${JSON.stringify(PIXEL_STYLE_ID)});if(!s||!d||d.textContent===s.css)return;var e=document.createElement("style");e.id=${JSON.stringify(SAVED_PIXEL_STYLE_ID)};e.textContent=s.css;document.head.appendChild(e);if(d.sheet)d.sheet.disabled=true;(s.fonts||[]).forEach(function(h){var l=document.createElement("link");l.rel="preload";l.as="font";l.crossOrigin="anonymous";l.href=h;document.head.appendChild(l)})}catch(x){}})()`;

// Runs after next-themes' script has set the light or dark class: sets the
// cached theme's variables for that mode on <html>, as ThemePresetSync does.
export const EARLY_THEME_SCRIPT = `(function(){try{var t=JSON.parse(localStorage.getItem(${JSON.stringify(THEME_VARS_KEY)})||"null");if(!t)return;var r=document.documentElement,c=r.classList.contains("dark")?t.dark:t.light;for(var k in c)r.style.setProperty("--"+k,c[k]);if(t.radius)r.style.setProperty("--radius",t.radius)}catch(x){}})()`;
