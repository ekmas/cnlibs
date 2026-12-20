"use client";

import { InstallTabs } from "@/components/docs/install-tabs";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ChartInstallCommand({
  name,
  url,
}: {
  name: string;
  url: string;
}) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button className="h-10 px-5 text-lg sm:h-12 sm:px-10" size="lg" />
        }
      >
        Install {name} charts
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] grid-rows-[auto_minmax(0,1fr)] [--px-border-color:transparent] sm:max-w-max">
        <DialogHeader>
          <DialogTitle>Install {name} charts</DialogTitle>
          <DialogDescription>
            Copy the command for your package manager below.
          </DialogDescription>
        </DialogHeader>
        {/* The dialog never scrolls (its pixel frame would scroll away with
            the content): it's capped to the screen, and this body scrolls,
            reaching to just inside the frame so its scrollbar sits in the
            padding, not on the frame. It never scrolls sideways: a long line
            scrolls in its own code block. */}
        <div className="code-scrollbar -mx-4 flex min-h-0 flex-col gap-4 overflow-y-auto overflow-x-hidden px-4">
          <div className="flex flex-col gap-2">
            <InstallTabs compact subcommand="add" unrounded url={url} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
