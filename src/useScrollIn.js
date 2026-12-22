import { useEffect } from "react";

/** Flips every [data-in] element to "on" the first time it scrolls into view; motion.css does the rest. */
export function useScrollIn() {
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.dataset.in = "on";
          seen.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    document.querySelectorAll("[data-in]").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);
}
