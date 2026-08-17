"use client";

import { useEffect, useRef } from "react";

/**
 * Soft radial glow that eases toward the cursor position every frame.
 * Mirrors resume.html's lerp-based follow (0.08 easing factor).
 */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    let mouseX = 0;
    let mouseY = 0;
    let glowX = 0;
    let glowY = 0;
    let frame: number;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      el.style.left = `${glowX}px`;
      el.style.top = `${glowY}px`;
      frame = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", handleMouseMove);
    frame = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      id="cursor-glow"
      ref={glowRef}
      className="pointer-events-none fixed z-0 h-[500px] w-[500px] rounded-full"
    />
  );
}
