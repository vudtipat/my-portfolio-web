import Card from "@/app/components/Card";
import Reveal from "@/app/components/Reveal";
import { skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-24">
      <Reveal className="mb-12 md:mb-16">
        <div className="mb-3 text-xs font-semibold tracking-[0.15em] text-accent-blue uppercase">
          {"// Skills"}
        </div>
        <h2 className="font-heading text-[clamp(2rem,4vw,2.8rem)] font-bold tracking-tight">
          Tech I Work With
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => (
          <Card key={category.title} className="p-9" delay={category.delay}>
            <h3 className="font-heading mb-5 flex items-center gap-2.5 text-base font-semibold">
              <span className={`h-2 w-2 rounded-full ${category.dotColorClass}`} /> {category.title}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {category.items.map((item) => (
                <span
                  key={item}
                  className={`${category.chipHoverClass} cursor-default rounded-xl px-4 py-2.5 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02]`}
                  style={{ background: "var(--surface)", border: "1px solid var(--border-color)", color: "var(--content-secondary)" }}
                >
                  {item}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
