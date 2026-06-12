import React from "react";
import { useReveal } from "@/lib/useReveal";
import { cn } from "@/lib/utils";

/**
 * Wraps a block with a staggered fade-up reveal on scroll.
 * Use `delay` (ms) to offset within a stagger group.
 */
export const Reveal = ({ as: Tag = "div", className, style, delay = 0, children, ...rest }) => {
  const ref = useReveal();
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      className={cn("reveal", className)}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
