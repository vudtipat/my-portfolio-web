"use client";

import { useEffect, useState } from "react";

/** True once the page has scrolled past `threshold` px — drives the navbar's compact/blurred state. */
export function useNavScroll(threshold = 50) {
  // Always false on the server and on first client render, so hydration
  // never has to compare against window.scrollY. Synced for real in the
  // effect below, which also catches a page that loads already scrolled.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return scrolled;
}
