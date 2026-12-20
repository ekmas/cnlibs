"use client";

import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { docsNav, gettingStartedNav } from "@/content/docs/manifest";
import { EXTERNAL_LINKS, NAV_LINKS } from "@/lib/site-nav";
import { cn } from "@/lib/utils";

const itemClassName =
  "flex min-h-9 items-center px-rounded-sm px-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground data-[active=true]:bg-accent data-[active=true]:text-accent-foreground";

function NavItem({
  href,
  label,
  active,
  onNavigate,
}: {
  href: string;
  label: string;
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={itemClassName}
      data-active={active}
      href={href}
      onClick={onNavigate}
    >
      {label}
    </Link>
  );
}

function NavSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-1">
      <h2 className="px-2 pb-1 text-muted-foreground text-xs">{title}</h2>
      {children}
    </section>
  );
}

/**
 * The header's menu below lg, where its section links don't fit: the
 * sections, every docs page (the docs sidebar is hidden on small screens)
 * and the external links, in a sheet from the left. Following a link closes
 * it.
 */
export function MobileNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger
        render={
          <Button
            className={cn("-ms-1", className)}
            size="icon"
            variant="ghost"
          >
            <MenuIcon />
            <span className="sr-only">Open menu</span>
          </Button>
        }
      />
      <SheetContent className="gap-0 p-0" side="left">
        <SheetHeader className="px-4 pt-4 pb-2">
          <SheetTitle>pixel</SheetTitle>
          <SheetDescription className="sr-only">
            Site and docs navigation
          </SheetDescription>
        </SheetHeader>
        <nav className="no-scrollbar flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-2 pt-2 pb-6 text-sm">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavItem
                active={link.isActive(pathname)}
                href={link.href}
                key={link.href}
                label={link.label}
                onNavigate={close}
              />
            ))}
          </div>
          <NavSection title="Getting Started">
            {gettingStartedNav.map((page) => (
              <NavItem
                active={pathname === page.href}
                href={page.href}
                key={page.href}
                label={page.title}
                onNavigate={close}
              />
            ))}
          </NavSection>
          <NavSection title="Components">
            {docsNav.map((doc) => (
              <NavItem
                active={pathname === `/docs/${doc.slug}`}
                href={`/docs/${doc.slug}`}
                key={doc.slug}
                label={doc.title}
                onNavigate={close}
              />
            ))}
          </NavSection>
          <NavSection title="Links">
            {EXTERNAL_LINKS.map((link) => (
              <a
                className={itemClassName}
                href={link.href}
                key={link.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {link.label}
              </a>
            ))}
          </NavSection>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
