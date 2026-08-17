"use client";

import { useState } from "react";
import Reveal from "@/app/components/Reveal";
import ProjectModal from "@/app/components/sections/ProjectModal";
import ProjectsCarousel from "@/app/components/sections/ProjectsCarousel";
import { projects, type Project } from "@/data/projects";

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openProject = (id: string) => {
    const project = projects.find((p) => p.id === id);
    if (!project) return;
    setActiveProject(project);
    setIsOpen(true);
  };

  return (
    <section id="projects" className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-24">
      <Reveal className="mb-12 md:mb-16">
        <div className="mb-3 text-xs font-semibold tracking-[0.15em] text-accent-blue uppercase">
          {"// Projects"}
        </div>
        <h2 className="font-heading text-[clamp(2rem,4vw,2.8rem)] font-bold tracking-tight">
          Things I&rsquo;ve Built
        </h2>
      </Reveal>

      <Reveal>
        <ProjectsCarousel onSelect={openProject} />
      </Reveal>

      <ProjectModal project={activeProject} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </section>
  );
}
