"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { docsNav, gettingStartedNav } from "@/content/docs/manifest";

/** Swaps SidebarMenuButton's plain focus ring for the library's notched
 * px-ring, scoped to just this docs sidebar (the shared component keeps its
 * default ring). focus-visible:ring-0 relies on tailwind-merge canceling the
 * base's focus-visible:ring-2 (same ring-width slot). The highlight is the
 * face (--px-bg); the base's bg-sidebar-accent classes are cleared, because
 * a px-ring element's own background is its focus ring, clipped to the ring
 * outline: painted too, it drew the highlight twice, the outline's corner
 * over the face's (a stray diagonal at Speck's corner). Like a Button, the
 * border sits a ring's width in (--px-border-offset), so the face and border
 * share one shape and focus shows a band (the sidebar ring at 50%, the
 * px-ring default's mix) around the ring-colored border; the band's
 * background is !important so a hover or active state can't clear it.
 * data-active:hover:*! re-asserts the active look on hover, so hovering an
 * already-active item doesn't switch it to the hover color. Tailwind wraps
 * the [data-active] check in :where(...) (zero specificity), so this
 * compound rule and the base's plain hover:text-sidebar-accent-foreground
 * are equal-specificity — which one wins would otherwise depend on
 * Tailwind's internal emit order, which isn't something this className
 * string controls. The trailing ! forces !important so it wins regardless.
 * The links use size lg for its corner, the one picked in Pixel settings
 * (px-rounded-md, not the small sizes' fixed 1-step), at the h-10 here. */
const menuButtonClassName =
  "h-10 px-ring text-base [--px-bg:var(--sidebar)] [--px-border-offset:var(--px-ring-width,2px)] [--px-ring-color:color-mix(in_oklab,var(--sidebar-ring)_50%,transparent)] hover:bg-transparent active:bg-transparent focus-visible:bg-(--px-ring-color)! data-active:bg-transparent data-open:hover:bg-transparent hover:[--px-bg:var(--sidebar-accent)] active:[--px-bg:var(--sidebar-accent)] focus-visible:ring-0 data-active:[--px-bg:var(--sidebar-accent)] data-active:text-sidebar-accent-foreground data-active:hover:[--px-bg:var(--sidebar-accent)]! data-active:hover:text-sidebar-accent-foreground! data-open:hover:[--px-bg:var(--sidebar-accent)]";
const groupLabelClassName = "text-sm";

/** Active-page indicator: a pixel dot with a 1-step corner. Every link has
 * one, in a slot that's closed unless the link is active (Base UI sets
 * data-active on the button). Opening the slot (a grid column going from
 * 0fr to 1fr, so it opens to exactly the dot plus the gap) pushes the label
 * right while the dot slides in from the slot's left edge; closing it does
 * the reverse. Changing pages moves both links at once, with plain CSS
 * transitions on the live sidebar, in pixel motion: four steps (the dot's
 * four pixels, one per step, 40ms each, the dissolve's beat), the first
 * one right away (jump-start) so the click answers at once. The slot's -me-2 cancels the button's
 * gap-2, so a closed slot takes no room; the dot's me-2 puts it back. */
function ActiveDot() {
  return (
    <span
      aria-hidden
      className="-me-2 grid shrink-0 grid-cols-[0fr] transition-[grid-template-columns] duration-160 ease-[steps(4,jump-start)] group-data-active/menu-button:grid-cols-[1fr] motion-reduce:transition-none"
    >
      <span className="flex min-w-0 overflow-hidden">
        <span className="me-2 shrink-0 -translate-x-full bg-sidebar-accent-foreground px-dot px-rounded-sm transition-transform duration-160 ease-[steps(4,jump-start)] group-data-active/menu-button:translate-x-0 motion-reduce:transition-none" />
      </span>
    </span>
  );
}

export function DocsSidebar() {
  const pathname = usePathname();

  return (
    // px-4 plus the group's and the buttons' p-2 put the labels where the
    // header's name starts (its sm:px-8), and keep the items off the
    // patterned frame edges (wider than the frame's pixel, --pxd).
    <Sidebar className="relative h-full bg-background px-4 px-edge-r px-frame-b px-frame-bl px-frame-l px-frame-r px-rounded-bl-md pb-(--pxd) [--pixel-size:10px] [--px-size-override:initial] [--sidebar:var(--background)] [&>[data-slot=sidebar-edge]]:hidden">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className={groupLabelClassName}>
            Getting Started
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {gettingStartedNav.map((page) => (
                <SidebarMenuItem key={page.href}>
                  <SidebarMenuButton
                    className={menuButtonClassName}
                    isActive={pathname === page.href}
                    render={<Link href={page.href} />}
                    size="lg"
                  >
                    <ActiveDot />
                    <span>{page.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel className={groupLabelClassName}>
            Components
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {docsNav.map((doc) => (
                <SidebarMenuItem key={doc.slug}>
                  <SidebarMenuButton
                    className={menuButtonClassName}
                    isActive={pathname === `/docs/${doc.slug}`}
                    render={<Link href={`/docs/${doc.slug}`} />}
                    size="lg"
                  >
                    <ActiveDot />
                    <span>{doc.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
