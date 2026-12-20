import { ItalicIcon } from "lucide-react";

import { Toggle } from "@/components/ui/toggle";

export function ToggleTextDemo() {
  return (
    <Toggle aria-label="Toggle italic">
      <ItalicIcon />
      Italic
    </Toggle>
  );
}
