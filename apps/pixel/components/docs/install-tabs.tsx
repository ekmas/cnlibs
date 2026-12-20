"use client";

import { useCallback } from "react";
import { CodeLine } from "@/components/docs/code-line";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  INSTALLERS,
  type PackageManager,
  RUNNERS,
  usePackageManager,
} from "@/lib/package-manager";
import { cn } from "@/lib/utils";

const RUNNER_IDS = Object.keys(RUNNERS) as PackageManager[];
const LAST_RUNNER_INDEX = RUNNER_IDS.length - 1;

const COMPACT_TRIGGER_CLASSNAME =
  "group-data-[variant=line]/tabs-list:py-1 group-data-[variant=line]/tabs-list:text-sm sm:group-data-[variant=line]/tabs-list:text-xs group-data-[variant=line]/tabs-list:[--pixel-size:3px]";

/** A command in each package manager: a shadcn CLI command for `url` (with
 * any `flags` after it), or, with `packages`, adding those packages. */
export function InstallTabs({
  url,
  subcommand = "add",
  flags,
  packages,
  unrounded = false,
  compact = false,
}: {
  url?: string;
  subcommand?: "add" | "init";
  /** Options after the URL, e.g. "-t next -b base" for init. */
  flags?: string;
  /** npm packages to add instead of a shadcn command. */
  packages?: readonly string[];
  /** True when these tabs sit nested under another tab (e.g. the "Shadcn
   * CLI" tab in InstallSection) — none of the four triggers round, not even
   * the outer first/last ones, since the outer tab strip already owns the
   * card's top corners. */
  unrounded?: boolean;
  /** Shrinks the trigger padding/text/pixel-size, for tighter spots like the
   * theme install dialog where two of these strips stack in one popup. */
  compact?: boolean;
}) {
  const [packageManager, setPackageManager] = usePackageManager();
  const handleValueChange = useCallback(
    (value: unknown) => setPackageManager(value as PackageManager),
    [setPackageManager]
  );

  return (
    <Tabs onValueChange={handleValueChange} value={packageManager}>
      <TabsList variant="strip">
        {RUNNER_IDS.map((id, index) => (
          <TabsTrigger
            className={cn(
              compact
                ? COMPACT_TRIGGER_CLASSNAME
                : "group-data-[variant=line]/tabs-list:text-xs sm:group-data-[variant=line]/tabs-list:text-sm"
            )}
            key={id}
            unrounded={
              unrounded || (index !== 0 && index !== LAST_RUNNER_INDEX)
            }
            value={id}
          >
            {id}
          </TabsTrigger>
        ))}
      </TabsList>
      {RUNNER_IDS.map((id) => {
        const command = packages
          ? `${INSTALLERS[id]} ${packages.join(" ")}`
          : RUNNERS[id](
              ["shadcn@latest", subcommand, url, flags]
                .filter(Boolean)
                .join(" ")
            );
        return (
          <TabsContent key={id} value={id}>
            <CodeLine compact={compact} value={command} />
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
