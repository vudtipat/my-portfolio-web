"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Card from "@/app/components/Card";
import { projects } from "@/data/projects";

type ProjectsCarouselProps = {
  onSelect: (id: string) => void;
};

/**
 * Horizontally-snapping project carousel. Mirrors resume.html's vanilla-JS
 * version: slidesPerView tracks the same breakpoints as each slide's width
 * classes below, dots/arrows scroll by "page", and everything re-measures
 * on resize.
 */
export default function ProjectsCarousel({ onSelect }: ProjectsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [slidesPerView, setSlidesPerView] = useState(1);
  const [activePage, setActivePage] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Derived, not stored: pageCount only ever depends on slidesPerView, so
  // there's nothing to synchronize via an effect.
  const pageCount = Math.max(1, Math.ceil(projects.length / slidesPerView));
  const clampedActivePage = Math.min(activePage, pageCount - 1);

  useEffect(() => {
    const mdQuery = window.matchMedia("(min-width: 768px)");
    const lgQuery = window.matchMedia("(min-width: 1024px)");
    const update = () => setSlidesPerView(lgQuery.matches ? 3 : mdQuery.matches ? 2 : 1);
    update();
    mdQuery.addEventListener("change", update);
    lgQuery.addEventListener("change", update);
    return () => {
      mdQuery.removeEventListener("change", update);
      lgQuery.removeEventListener("change", update);
    };
  }, []);

  const maxScrollLeft = useCallback(() => {
    const track = trackRef.current;
    return track ? track.scrollWidth - track.clientWidth : 0;
  }, []);

  // Scroll position (px) that puts "page" p into view. The last page is
  // clamped to maxScrollLeft so it isn't an unreachable position when the
  // final page has fewer than slidesPerView items left.
  const pageScrollLeft = useCallback(
    (page: number) => {
      const track = trackRef.current;
      if (!track) return 0;
      const idx = Math.min(page * slidesPerView, projects.length - 1);
      const target = track.children[idx] as HTMLElement | undefined;
      if (!target) return 0;
      const left = target.offsetLeft - track.offsetLeft;
      return Math.min(left, maxScrollLeft());
    },
    [slidesPerView, maxScrollLeft]
  );

  const goToPage = (page: number) => {
    trackRef.current?.scrollTo({ left: pageScrollLeft(page), behavior: "smooth" });
  };

  const updateActive = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = maxScrollLeft();
    const ratio = max <= 0 ? 0 : track.scrollLeft / max;
    const page = max <= 0 ? 0 : Math.min(pageCount - 1, Math.round(ratio * (pageCount - 1)));
    setActivePage(page);
    setAtStart(track.scrollLeft <= 4);
    setAtEnd(track.scrollLeft >= max - 4);
  }, [maxScrollLeft, pageCount]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let timer: ReturnType<typeof setTimeout>;
    const handleScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(updateActive, 80);
    };
    track.addEventListener("scroll", handleScroll);
    return () => {
      track.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, [updateActive]);

  // Re-measure after layout settles whenever the visible slide count changes
  // (e.g. crossing a breakpoint). Deferred to a frame so this reads the
  // post-resize DOM rather than racing it.
  useEffect(() => {
    const frame = requestAnimationFrame(updateActive);
    return () => cancelAnimationFrame(frame);
  }, [slidesPerView, updateActive]);

  return (
    <div className="relative">
      <div ref={trackRef} id="projects-track" className="carousel-track flex gap-6 overflow-x-auto pb-2">
        {projects.map((project) => (
          <Card
            key={project.id}
            reveal={false}
            className="carousel-slide group w-full shrink-0 cursor-pointer p-9 md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            onClick={() => onSelect(project.id)}
          >
            <h3 className="font-heading mb-1 text-lg font-semibold">{project.title}</h3>
            <div className="mb-3 text-xs" style={{ color: "var(--content-muted)" }}>
              {project.company}
            </div>
            <p className="mb-4 text-sm leading-relaxed" style={{ color: "var(--content-secondary)" }}>
              {project.cardDescription}
            </p>
            <span
              className="project-readmore inline-flex items-center gap-1 text-xs font-semibold transition-colors duration-300 hover:text-accent-blue"
              style={{ color: "var(--content-muted)" }}
            >
              Read More{" "}
              <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </Card>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          className="carousel-nav-btn"
          aria-label="Previous project"
          disabled={atStart}
          onClick={() => goToPage(Math.max(0, clampedActivePage - 1))}
        >
          ‹
        </button>
        <div className="flex items-center gap-2">
          {Array.from({ length: pageCount }).map((_, i) => (
            <button
              key={i}
              className={`carousel-dot ${clampedActivePage === i ? "active" : ""}`}
              aria-label={`Go to page ${i + 1}`}
              onClick={() => goToPage(i)}
            />
          ))}
        </div>
        <button
          className="carousel-nav-btn"
          aria-label="Next project"
          disabled={atEnd}
          onClick={() => goToPage(Math.min(pageCount - 1, clampedActivePage + 1))}
        >
          ›
        </button>
      </div>
    </div>
  );
}
