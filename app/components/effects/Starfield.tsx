"use client";

import { useEffect, useState } from "react";

const STAR_COUNT = 200;

type Star = {
  id: number;
  size: number;
  left: number;
  top: number;
  opacity: number;
  duration: number;
  delay: number;
};

function generateStars(): Star[] {
  return Array.from({ length: STAR_COUNT }, (_, id) => ({
    id,
    size: Math.random() * 2 + 0.5,
    left: Math.random() * 100,
    top: Math.random() * 100,
    opacity: Math.random() * 0.6 + 0.1,
    duration: Math.random() * 4 + 2,
    delay: Math.random() * 4,
  }));
}

/**
 * Twinkling starfield background. Dark theme shows white dots at full
 * opacity; light theme fades it out via --star-opacity and swaps the dot
 * color to a subtle gray (see .star / [data-theme="light"] .star in globals.css).
 */
export default function Starfield() {
  // Empty on the server and on first client render, so SSR markup has no
  // stars to mismatch. Populated after mount, once, so positions stay
  // stable across re-renders and never have to match server-rendered values.
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    setStars(generateStars());
  }, []);

  return (
    <div
      id="starfield"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-600"
      style={{ opacity: "var(--star-opacity)" }}
    >
      {stars.map((star) => (
        <div
          key={star.id}
          className="star absolute rounded-full bg-white"
          style={{
            width: star.size,
            height: star.size,
            left: `${star.left}%`,
            top: `${star.top}%`,
            opacity: star.opacity,
            animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
