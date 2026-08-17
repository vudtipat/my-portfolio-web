export type NavLink = {
  href: string;
  label: string;
};

export const navLinks: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

// Stable module-level reference so hooks depending on it (useScrollSpy)
// don't re-subscribe on every render.
export const navSectionIds: string[] = navLinks.map((link) => link.href.slice(1));
