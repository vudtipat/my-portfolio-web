import Image from "next/image";
import Card from "@/app/components/Card";
import Reveal from "@/app/components/Reveal";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-24">
      <Reveal className="mb-12 md:mb-16">
        <div className="mb-3 text-xs font-semibold tracking-[0.15em] text-accent-blue uppercase">
          {"// Experience"}
        </div>
        <h2 className="font-heading text-[clamp(2rem,4vw,2.8rem)] font-bold tracking-tight">
          Where I&rsquo;ve Built Things
        </h2>
      </Reveal>

      <div className="timeline-line relative pl-10">
        {experience.map((item, i) => (
          <Reveal
            key={item.id}
            className={`relative ${i < experience.length - 1 ? "mb-10" : ""}`}
          >
            <span
              className={`absolute top-9 left-[-31px] z-[2] h-4 w-4 rounded-full border-[3px] ${item.dotColorClass} ${item.dotShadow}`}
              style={{ borderColor: "var(--bg-primary)" }}
            />
            <Card reveal={false} className="p-9">
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-3.5">
                  <Image
                    src={item.logo}
                    alt={item.logoAlt}
                    width={48}
                    height={48}
                    className="h-12 w-12 shrink-0 rounded-xl object-contain"
                  />
                  <div>
                    <div className="font-heading text-lg font-semibold">{item.role}</div>
                    <div className="text-sm font-medium text-accent-blue">{item.company}</div>
                  </div>
                </div>
                <span
                  className="tag-period rounded-full px-3 py-1 text-xs whitespace-nowrap"
                  style={{ color: "var(--content-muted)", background: "rgba(var(--bg-primary-rgb),0.3)" }}
                >
                  {item.period}
                </span>
              </div>
              <p className="mb-4 text-sm leading-relaxed" style={{ color: "var(--content-secondary)" }}>
                {item.description}
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
