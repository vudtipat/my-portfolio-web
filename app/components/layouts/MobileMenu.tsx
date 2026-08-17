"use client";

import type { NavLink } from "@/data/nav";
import { scrollToHash } from "@/lib/scroll";

type MobileMenuProps = {
  links: NavLink[];
  isOpen: boolean;
  onNavigate: (hash: string) => void;
};

export default function MobileMenu({ links, isOpen, onNavigate }: MobileMenuProps) {
  return (
    <div
      id="mobileMenu"
      className={`fixed inset-0 z-[99] flex flex-col items-center justify-center gap-8 backdrop-blur-2xl transition-all duration-500 ${
        isOpen
          ? "translate-y-0 pointer-events-auto opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
      style={{ background: "rgba(var(--bg-primary-rgb), 0.95)" }}
    >
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="mobile-nav-link font-heading text-2xl font-semibold transition-colors duration-300"
          style={{ color: "var(--content-secondary)" }}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(link.href);
            // Let the menu-close transition run before jumping to the section.
            setTimeout(() => scrollToHash(link.href), 300);
          }}
        >
          {link.label}
        </a>
      ))}
      <div className="mt-4 flex gap-2">
        <span className="h-2 w-2 rounded-full bg-accent-blue" />
        <span className="h-2 w-2 rounded-full bg-accent-red" />
        <span className="h-2 w-2 rounded-full bg-accent-yellow" />
        <span className="h-2 w-2 rounded-full bg-accent-green" />
      </div>
    </div>
  );
}
