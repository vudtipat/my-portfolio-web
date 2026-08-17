import MagneticLink from "@/app/components/MagneticLink";
import Reveal from "@/app/components/Reveal";

const contactLinks = [
  {
    href: "mailto:wudtipat42@gmail.com",
    label: "wudtipat42@gmail.com",
    external: false,
    icon: <span className="text-lg">✉</span>,
  },
  {
    href: "https://www.linkedin.com/in/vudtipat-saichana-b65312132/",
    label: "LinkedIn",
    external: true,
    icon: (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5A1.56 1.56 0 1 1 6.94 5.38a1.56 1.56 0 0 1 0 3.12ZM5.5 9.55h2.88v8.24H5.5V9.55Zm4.52 0h2.75v1.12h.04c.38-.72 1.32-1.48 2.72-1.48 2.9 0 3.43 1.9 3.43 4.37v4.23h-2.88v-3.96c0-.94-.02-2.15-1.31-2.15-1.31 0-1.51 1.02-1.51 2.08v3.99h-2.88V9.55Z" />
      </svg>
    ),
  },
  {
    href: "https://github.com/vudtipat",
    label: "GitHub",
    external: true,
    icon: (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.9.58.11.79-.25.79-.56 0-.28-.01-1.21-.02-2.2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.14 1.18a10.9 10.9 0 0 1 5.72 0c2.18-1.49 3.14-1.18 3.14-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.42-2.7 5.39-5.27 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.13 0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    href: "https://medium.com/@vudtipat",
    label: "Medium",
    external: true,
    icon: (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5v9A1.5 1.5 0 0 1 18.5 18h-13A1.5 1.5 0 0 1 4 16.5v-9Zm2 1.3v7.4l1.75-1.56c.15-.13.34-.2.54-.2h7.84c.2 0 .39.07.54.2L18 16.2V8.8l-1.57 1.4c-.31.28-.7.43-1.11.42H9.68c-.41.01-.8-.15-1.11-.42L6 8.8Zm11.5 0-2.27 2.02a1.9 1.9 0 0 1-2.46 0L10.5 8.8H6.5v1.1l2.13 1.9a3.2 3.2 0 0 0 4.15 0L15 9.9l1.5 1.33V8.8h-1.5Z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[1100px] px-5 py-20 md:px-10 md:py-28">
      <Reveal className="mb-12 md:mb-16">
        <div className="mb-3 text-xs font-semibold tracking-[0.15em] text-accent-blue uppercase">
          {"// Contact"}
        </div>
        <h2 className="font-heading mb-4 text-[clamp(2rem,4vw,2.8rem)] font-bold tracking-tight">
          Let&rsquo;s Build Something
        </h2>
        <p className="max-w-[500px] text-base leading-relaxed" style={{ color: "var(--content-secondary)" }}>
          Always interested in challenging projects, technical discussions, and opportunities to
          create meaningful impact through engineering.
        </p>
      </Reveal>

      <Reveal className="flex flex-wrap justify-center gap-4">
        {contactLinks.map((link) => (
          <MagneticLink
            key={link.href}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            className="flex items-center gap-2.5 rounded-2xl px-7 py-4 text-sm no-underline transition-all duration-300 hover:-translate-y-1 hover:border-accent-blue hover:shadow-[0_10px_40px_rgba(66,133,244,0.15)]"
            style={{ background: "var(--surface)", border: "1px solid var(--border-color)", color: "var(--content-secondary)" }}
          >
            {link.icon} {link.label}
          </MagneticLink>
        ))}
      </Reveal>
    </section>
  );
}
