import { useSyncExternalStore } from "react";

const subscribeNever = () => () => undefined;

/** False while React hydrates the server's HTML, true from then on. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  );
}
