import FloatingIcons from "@/app/components/sections/FloatingIcons";
import MagneticLink from "@/app/components/MagneticLink";
import { EXPERIENCE_START_DATE, getYearsOfExperience } from "@/lib/experience";

export default function Hero() {
  const years = getYearsOfExperience(EXPERIENCE_START_DATE);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center px-5 pt-24 pb-16 md:px-10 md:pt-32 md:pb-20"
    >
      <FloatingIcons />

      <div className="max-w-[900px] text-center">
        <div
          className="animate-float-in-1 mb-8 inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm"
          style={{ border: "1px solid var(--border-color)", background: "var(--surface)", color: "var(--content-secondary)" }}
        >
          <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-accent-green shadow-[0_0_8px_#34a853]" />
          Open to new opportunities
        </div>

        <h1 className="animate-float-in-2 font-heading mb-6 text-[clamp(3rem,7vw,5.5rem)] leading-none font-bold tracking-tighter">
          <span className="gradient-text">Vudtipat Saishana</span>
          <br />
          Software Engineer
        </h1>

        <p
          className="animate-float-in-3 mx-auto mb-10 max-w-[600px] text-[clamp(1rem,2vw,1.25rem)] leading-relaxed"
          style={{ color: "var(--content-secondary)" }}
        >
          Software Engineer with <span>{years}</span>+ years of experience, passionate about
          building high-quality software and continuously learning new technologies. Experienced
          in delivering large-scale, production-grade projects with a focus on reliability and
          scalability.
        </p>

        <div className="animate-float-in-4 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <MagneticLink
            href="#contact"
            className="rounded-xl bg-accent-blue px-8 py-3.5 text-sm font-medium text-white no-underline shadow-[0_4px_20px_rgba(66,133,244,0.3)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(66,133,244,0.4)]"
          >
            Get in Touch
          </MagneticLink>
          <MagneticLink
            href="#projects"
            className="rounded-xl px-8 py-3.5 text-sm font-medium no-underline transition-all duration-300"
            style={{ background: "var(--surface)", color: "var(--content-primary)", border: "1px solid var(--border-color)" }}
          >
            View Projects
          </MagneticLink>
        </div>
      </div>
    </section>
  );
}
