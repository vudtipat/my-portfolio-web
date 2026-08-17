"use client";

import type { HTMLAttributes, MouseEvent } from "react";
import { useReveal } from "@/hooks/useReveal";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  /** Stagger for the scroll-reveal transition, e.g. "0.2s". */
  delay?: string;
  /**
   * Whether this card drives its own scroll-reveal. Set false when a parent
   * already wraps the card in a `<Reveal>` (Experience's timeline entries) or
   * when the card can sit off-screen horizontally where reveal-on-vertical-
   * intersection doesn't make sense (Projects carousel slides).
   */
  reveal?: boolean;
};

/**
 * The recurring "glass" card used across About/Experience/Skills/Projects/
 * Education: scroll-reveal, hover glow (card-shimmer), a light-theme solid
 * background, and a subtle 3D tilt that follows the cursor.
 */
export default function Card({ className, style, delay, reveal = true, children, ...rest }: CardProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  const handleMouseEnter = () => {
    if (ref.current) ref.current.style.boxShadow = "var(--card-shadow)";
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `translateY(-4px) perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.boxShadow = "";
    el.style.transform = "";
  };

  return (
    <div
      ref={ref}
      className={`card-shimmer card-light-bg relative overflow-hidden rounded-2xl transition-all duration-400 hover:-translate-y-1 ${
        reveal ? `reveal ${visible ? "visible" : ""}` : ""
      } ${className ?? ""}`}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border-color)",
        transitionDelay: delay,
        ...style,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {children}
    </div>
  );
}
