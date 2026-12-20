import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

/**
 * Code in running text, drawn as a badge (the outline Badge, rendered as a
 * <code>): its pixel border and font (font-sans, the pixel font, over the
 * browser's monospace for <code>). Its size and padding are relative
 * to the text around it (em) instead of the badge's text-xs, so it sits on
 * the line, baseline to baseline, without pushing the lines apart.
 */
export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <Badge
      className="min-h-0 px-[0.5em] py-[0.1em] align-baseline font-sans text-[0.8em] leading-normal"
      render={<code />}
      variant="outline"
    >
      {children}
    </Badge>
  );
}
