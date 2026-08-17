"use client";

import type { HTMLAttributes } from "react";
import { useReveal } from "@/hooks/useReveal";

type RevealProps = HTMLAttributes<HTMLDivElement> & {
  delay?: string;
};

/** Plain scroll-reveal wrapper for non-card content (section headers, groups). */
export default function Reveal({ className, style, delay, children, ...rest }: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "visible" : ""} ${className ?? ""}`}
      style={{ transitionDelay: delay, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}
