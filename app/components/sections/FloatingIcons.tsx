"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

const ICONS: { icon: string; style: CSSProperties; delay: string }[] = [
  { icon: "⚛", style: { top: "20%", left: "8%" }, delay: "0s" },
  { icon: "🐳", style: { top: "15%", right: "10%" }, delay: "-1.5s" },
  { icon: "⚡", style: { top: "60%", left: "5%" }, delay: "-3s" },
  { icon: "☁️", style: { top: "70%", right: "8%" }, delay: "-4.5s" },
  { icon: "🔷", style: { top: "40%", left: "12%" }, delay: "-6s" },
  { icon: "🚀", style: { top: "45%", right: "15%" }, delay: "-2s" },
  { icon: "📊", style: { top: "80%", left: "20%" }, delay: "-5s" },
  { icon: "🔐", style: { top: "25%", right: "20%" }, delay: "-7s" },
];

/** Decorative tech-stack emoji drifting in the hero background, with a subtle cursor parallax. */
export default function FloatingIcons() {
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      iconRefs.current.forEach((icon, i) => {
        if (!icon) return;
        const speed = (i + 1) * 5;
        icon.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    };
    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {ICONS.map((item, i) => (
        <div
          key={item.icon}
          ref={(el) => {
            iconRefs.current[i] = el;
          }}
          className="float-icon absolute animate-antigravity text-3xl opacity-15"
          style={{ ...item.style, animationDelay: item.delay }}
        >
          {item.icon}
        </div>
      ))}
    </div>
  );
}
