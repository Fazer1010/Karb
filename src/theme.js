import { useSyncExternalStore } from "react";

// The mode lives in <html data-mode>. index.html sets it before the first paint.
const root = document.documentElement;
const KEY = "karb-mode";

export const isDark = () => root.dataset.mode === "dark";

export function onModeChange(callback) {
  const watcher = new MutationObserver(callback);
  watcher.observe(root, { attributes: true, attributeFilter: ["data-mode"] });
  return () => watcher.disconnect();
}

export const useIsDark = () => useSyncExternalStore(onModeChange, isDark);

function apply(mode) {
  root.dataset.mode = mode;
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--color-paper").trim();
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    // Storage can be blocked. The mode still changes for this visit.
  }
}

/** Switch mode, with the new colours spreading out from the button that was pressed. */
export function toggleMode(button) {
  const next = isDark() ? "light" : "dark";
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply(next);
    return;
  }
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const spread = { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] };
  document.startViewTransition(() => apply(next)).ready.then(
    () => root.animate(spread, { duration: 650, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }),
    () => {}, // Skipped, for example by a second quick press. The mode has still changed.
  );
}
