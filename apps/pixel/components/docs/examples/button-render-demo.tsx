import { buttonVariants } from "@/components/ui/button";

export function ButtonRenderDemo() {
  return (
    <a
      href="/docs"
      className={buttonVariants({ variant: "secondary", size: "sm" })}
    >
      Login
    </a>
  );
}
