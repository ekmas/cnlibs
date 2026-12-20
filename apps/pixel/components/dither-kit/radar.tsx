"use client"

import { useEffect } from "react"
import type { AreaVariant } from "./chart-context"
import { warnIfNotInConfig } from "./lib"
import { usePolarPart } from "./polar-context"

export type RadarProps = {
  dataKey: string
  variant?: AreaVariant
}

/**
 * One radar series — a closed polygon over the spokes. Sets this series' fill
 * variant; the dithered polygon is painted on the canvas.
 */
export function Radar({ dataKey, variant = "gradient" }: RadarProps) {
  const ctx = usePolarPart("Radar", "radar")
  const { registerVariant, unregisterVariant } = ctx

  warnIfNotInConfig("Radar", dataKey, ctx.config)

  useEffect(() => {
    registerVariant(dataKey, variant)
    return () => unregisterVariant(dataKey)
  }, [dataKey, variant, registerVariant, unregisterVariant])

  return null
}
