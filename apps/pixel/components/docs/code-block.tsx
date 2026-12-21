import { CopyButton } from "@/components/docs/copy-button";
import { cn } from "@/lib/utils";

const MAX_VISIBLE_LINES = 13;

export function CodeBlock({
  code,
  roundedTop = true,
}: {
  code: string;
  roundedTop?: boolean;
}) {
  const isScrollable = code.split("\n").length > MAX_VISIBLE_LINES;

  return (
    <div
      className={cn(
        // The frame draws above the code (before:z-10), so a line scrolled
        // sideways slides under it.
        "relative bg-(--code-surface) [--code-surface:var(--background)] [--pixel-size:4px] before:z-10",
        roundedTop
          ? "px-border-md px-rounded-md"
          : "mx-0.5 px-border-b-md px-rounded-b-md"
      )}
    >
      {/* The code runs the block's full width, under the copy button; the
          end padding lets a long line's end scroll out from under it. */}
      <pre className="code-scrollbar max-h-[200px] overflow-auto p-4 pe-13 text-xs sm:max-h-[300px] sm:text-sm">
        <code className="font-mono">{code}</code>
      </pre>
      {isScrollable ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8" />
      ) : null}
      {/* Over the end of the first line, under the frame: a box one line
          tall where the first line is, so the button is centered on it
          whatever its height, filled with the code's background from just
          before the button to the edge, so the line doesn't show past it.
          A block that scrolls down keeps its scrollbar clear (Chrome's thin
          scrollbar is 10px). */}
      <div
        className={cn(
          "pointer-events-none absolute top-4 z-[5] flex h-[1lh] items-center bg-(--code-surface) ps-1 text-xs sm:text-sm",
          isScrollable
            ? "end-[10px] pe-[calc(var(--spacing)*3-10px)] sm:pe-[calc(var(--spacing)*3.5-10px)]"
            : "end-0 pe-3 sm:pe-3.5"
        )}
      >
        <CopyButton className="pointer-events-auto" value={code} />
      </div>
    </div>
  );
}
