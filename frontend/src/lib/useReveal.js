import { useEffect, useRef, useState } from "react";

/**
 * Adds the in-view class once the element is ~15% visible.
 * If the element is already in the viewport on mount, reveal immediately
 * so route changes don't briefly show empty content.
 * Respects prefers-reduced-motion via CSS.
 */
export function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return undefined;

    // If already visible on mount (e.g. above-the-fold after a route change), reveal now.
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh * 0.9 && rect.bottom > 0) {
      el.classList.add("in-view");
      setSeen(true);
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("in-view");
            setSeen(true);
            io.disconnect();
          }
        });
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);

  return ref;
}
