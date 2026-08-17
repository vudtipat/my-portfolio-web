"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "@/app/components/ThemeToggle";
import MobileMenu from "@/app/components/layouts/MobileMenu";
import { navLinks, navSectionIds } from "@/data/nav";
import { useNavScroll } from "@/hooks/useNavScroll";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { scrollToHash } from "@/lib/scroll";

export default function Header() {
  const scrolled = useNavScroll(50);
  const activeId = useScrollSpy(navSectionIds);
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock page scroll while the mobile menu overlay is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 right-0 left-0 z-[100] flex items-center justify-between border-b px-5 backdrop-blur-xl transition-all duration-300 md:px-10 ${
          scrolled ? "py-3" : "py-4 md:py-5"
        }`}
        style={{
          background: scrolled ? "var(--nav-bg-scroll)" : "var(--nav-bg)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="font-heading text-xl font-semibold tracking-tight">
          Vudtipat.S
          <span className="ml-1 inline-block h-2 w-2 animate-dot-pulse rounded-full" />
        </div>

        {/* Desktop Links */}
        <ul className="hidden list-none items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`nav-link relative text-sm font-normal tracking-widest uppercase transition-colors duration-300 ${
                  activeId === link.href.slice(1) ? "active" : ""
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash(link.href);
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <ThemeToggle id="themeToggleDesktop" />
          </li>
        </ul>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle id="themeToggleMobile" />
          <button
            id="menuToggle"
            className={`hamburger flex cursor-pointer flex-col gap-[5px] border-none bg-transparent p-1 ${
              menuOpen ? "active" : ""
            }`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className="block h-[2px] w-6 rounded-sm transition-all duration-300"
              style={{ background: "var(--content-secondary)" }}
            />
            <span
              className="block h-[2px] w-6 rounded-sm transition-all duration-300"
              style={{ background: "var(--content-secondary)" }}
            />
            <span
              className="block h-[2px] w-6 rounded-sm transition-all duration-300"
              style={{ background: "var(--content-secondary)" }}
            />
          </button>
        </div>
      </nav>

      <MobileMenu
        links={navLinks}
        isOpen={menuOpen}
        onNavigate={() => setMenuOpen(false)}
      />
    </>
  );
}
