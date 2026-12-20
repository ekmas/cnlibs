// The theme the site starts with (what a first visit and the picker's reset
// show), and that a new app is set up with (lib/setup-item.ts). Its own
// module, not lib/theme-preset.ts, so server components can read it:
// theme-preset is a client module. app/globals.css holds its colors too.
export const DEFAULT_THEME_PRESET = "modern-minimal";
