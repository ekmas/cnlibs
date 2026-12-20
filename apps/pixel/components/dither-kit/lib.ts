import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/** Tailwind-aware className combiner — local copy so the chart pack is
 * self-contained and portable as a registry. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Bundlers (Next.js, Vite) replace process.env.NODE_ENV; declared here so an
// app without Node's types, like a Vite app, still type-checks.
declare const process: { env: { NODE_ENV?: string } }

/** In development, warns when a series' dataKey has no entry in the chart
 * config, which gives it its colour and label. */
export function warnIfNotInConfig(
  part: string,
  dataKey: string,
  config: Record<string, unknown>
) {
  if (process.env.NODE_ENV !== "production" && !config[dataKey]) {
    console.warn(
      `<${part} dataKey="${dataKey}" />: "${dataKey}" is not in the chart \`config\`. Add it so the series has a colour and label.`
    )
  }
}
