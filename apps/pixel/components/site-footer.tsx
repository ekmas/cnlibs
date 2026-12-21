export function SiteFooter() {
  return (
    // Its own background, so the page texture behind the page stops at it.
    // The top padding adds the seam's pixel (--px, px-seam-t), so the text
    // sits as far below the seam as above the frame's bottom edge.
    <footer className="border-t bg-background px-6 px-frame-t px-seam-t pt-[calc(var(--spacing)*6+var(--px))] pb-6 [--pixel-size:0px] [--px-size-override:initial] sm:border-t-0 sm:[--pixel-size:10px]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-4 text-muted-foreground text-xs sm:text-sm">
        <p>
          Built by{" "}
          <a
            className="px-underline"
            href="https://samuelbreznjak.com"
            rel="noopener noreferrer"
            target="_blank"
          >
            Samuel
          </a>
          . Part of{" "}
          <a
            className="px-underline"
            href="https://cnlibs.com"
            rel="noopener noreferrer"
            target="_blank"
          >
            cnlibs
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
