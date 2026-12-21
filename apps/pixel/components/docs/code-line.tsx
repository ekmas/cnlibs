import { CopyButton } from "@/components/docs/copy-button";
import { cn } from "@/lib/utils";

/**
 * A one-line command under a tab strip, its copy button laid over the end of
 * the line on the line's own background (--code-surface, --background unless
 * set), so the command runs right up to the button and scrolls under it. The
 * button sits in a box one line tall, so it's centered on the text whatever
 * its own height, filled with that background from just before the button
 * to the edge, under the frame (which draws above the code, so the command
 * slides under it too). The end padding lets the command's last characters
 * scroll out from under the button.
 */
export function CodeLine({
  value,
  compact = false,
  className,
}: {
  value: string;
  /** Smaller text, for tight spots like the theme install dialog. */
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-0.5 bg-(--code-surface) px-border-b-md px-rounded-b-md [--code-surface:var(--background)] [--pixel-size:4px] before:z-10",
        compact ? "text-xs" : "text-sm",
        className
      )}
    >
      <code className="code-scrollbar block overflow-x-auto whitespace-nowrap py-2.5 ps-4 pe-11 font-mono">
        {value}
      </code>
      <div
        className={cn(
          "pointer-events-none absolute end-0 top-2.5 z-[5] flex h-[1lh] items-center bg-(--code-surface) ps-1",
          compact ? "pe-1.5" : "pe-2"
        )}
      >
        <CopyButton className="pointer-events-auto" value={value} />
      </div>
    </div>
  );
}
