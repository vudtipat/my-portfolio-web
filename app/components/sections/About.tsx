import Card from "@/app/components/Card";
import Reveal from "@/app/components/Reveal";
import StatCounter from "@/app/components/StatCounter";
import { totalProjectsDelivered } from "@/data/projects";
import { EXPERIENCE_START_DATE, getYearsOfExperience } from "@/lib/experience";

export default function About() {
  const years = getYearsOfExperience(EXPERIENCE_START_DATE);

  return (
    <section id="about" className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-24">
      <Reveal className="mb-12 md:mb-16">
        <div className="mb-3 text-xs font-semibold tracking-[0.15em] text-accent-blue uppercase">
          {"// About Me"}
        </div>
        <h2 className="font-heading text-[clamp(2rem,4vw,2.8rem)] font-bold tracking-tight">
          Crafting Digital Experiences
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="p-9" delay="0.1s">
          <div className="mb-4 text-2xl">🧠</div>
          <h3 className="font-heading mb-2 text-lg font-semibold">Who I Am</h3>
          <p className="text-sm leading-relaxed" style={{ color: "var(--content-secondary)" }}>
            I&rsquo;m a Software Engineer with strong backend expertise and the ability to work
            across frontend, mobile, and full-stack product development. I enjoy building
            scalable systems, APIs, and distributed services with a focus on reliability,
            performance, and maintainability. My experience spans web applications, mobile apps,
            microservices, and event-driven systems using queues and pub/sub patterns such as
            Kafka.
          </p>
        </Card>

        <Card className="p-9" delay="0.2s">
          <div className="mb-4 text-2xl">🎯</div>
          <h3 className="font-heading mb-2 text-lg font-semibold">What I Do</h3>
          <p className="text-sm leading-relaxed" style={{ color: "var(--content-secondary)" }}>
            I design and build robust backend platforms and product features while also
            contributing to frontend experiences when needed. From mobile applications to web
            services, microservices, and asynchronous workflows, I turn complex business
            requirements into scalable, maintainable solutions.
          </p>
        </Card>

        <Card className="p-9" delay="0.3s">
          <StatCounter target={years} />
          <div className="mt-1 text-xs tracking-widest uppercase" style={{ color: "var(--content-muted)" }}>
            Years of Experience
          </div>
        </Card>

        <Card className="p-9" delay="0.4s">
          <StatCounter target={totalProjectsDelivered} />
          <div className="mt-1 text-xs tracking-widest uppercase" style={{ color: "var(--content-muted)" }}>
            Projects Delivered
          </div>
        </Card>
      </div>
    </section>
  );
}
