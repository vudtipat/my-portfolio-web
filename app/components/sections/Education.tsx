import Card from "@/app/components/Card";
import Reveal from "@/app/components/Reveal";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-24">
      <Reveal className="mb-12 md:mb-16">
        <div className="mb-3 text-xs font-semibold tracking-[0.15em] text-accent-blue uppercase">
          {"// Education"}
        </div>
        <h2 className="font-heading text-[clamp(2rem,4vw,2.8rem)] font-bold tracking-tight">
          Where I Learned
        </h2>
      </Reveal>

      <Card className="flex flex-col items-center gap-6 p-9 md:flex-row">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl"
          style={{
            background: "linear-gradient(135deg, rgba(6,95,70,0.12), rgba(16,185,129,0.18))",
            border: "1px solid rgba(16,185,129,0.35)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- remote logo, not worth a next.config remotePatterns entry for one image */}
          <img
            src="https://www.src.ku.ac.th/th/info/logo/Original2.png"
            alt="Kasetsart University logo"
            className="h-full w-full rounded-xl object-contain"
          />
        </div>
        <div className="text-center md:text-left">
          <h3 className="font-heading mb-1 text-lg font-semibold">
            B.Eng., Department of Computer Engineering
          </h3>
          <div className="mb-1 text-sm text-accent-green">Kasetsart University — Sriracha Campus</div>
          <div className="text-xs" style={{ color: "var(--content-muted)" }}>
            2017 — 2021 · GPA 2.95
          </div>
        </div>
      </Card>
    </section>
  );
}
