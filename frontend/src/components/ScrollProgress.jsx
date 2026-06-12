import React, { useEffect, useState } from "react";

export const ScrollProgress = () => {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const max = (h.scrollHeight - h.clientHeight) || 1;
      setPct(Math.min(100, Math.max(0, (scrolled / max) * 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div data-testid="scroll-progress" className="fixed top-0 inset-x-0 z-[60] h-[3px] bg-transparent pointer-events-none">
      <div
        className="h-full bg-swan-gold transition-[width] duration-150"
        style={{ width: `${pct}%`, boxShadow: "0 0 8px rgba(201,162,75,0.6)" }}
      />
    </div>
  );
};

export default ScrollProgress;
