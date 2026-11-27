import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function useIsTouch() {
  return useSyncExternalStore(
    emptySubscribe,
    () => typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0),
    () => true
  );
}
