"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";

type ProjectModalProps = {
  /** Last-selected project. Kept around while closing so the fade-out doesn't blank the content. */
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
};

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (isOpen) closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeydown);
    return () => document.removeEventListener("keydown", handleKeydown);
  }, [isOpen, onClose]);

  return (
    <div
      id="projectModal"
      className={`fixed inset-0 z-[200] flex items-center justify-center p-5 transition-opacity duration-300 ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      style={{ background: "rgba(var(--bg-primary-rgb), 0.75)", backdropFilter: "blur(8px)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="projectModalBox"
        className={`relative max-h-[85vh] w-full max-w-[640px] overflow-y-auto rounded-2xl p-8 pt-14 transition-transform duration-300 md:p-10 md:pt-16 ${
          isOpen ? "scale-100" : "scale-95"
        }`}
        style={{ background: "var(--surface-solid)", border: "1px solid var(--border-color)", boxShadow: "var(--card-shadow)" }}
      >
        <button
          ref={closeBtnRef}
          id="projectModalClose"
          aria-label="Close"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300"
          style={{ background: "var(--surface)", border: "1px solid var(--border-color)", color: "var(--content-secondary)" }}
          onClick={onClose}
        >
          ✕
        </button>

        {project && (
          <>
            <h3 className="font-heading mb-1 text-2xl font-bold">{project.title}</h3>
            <div className="mb-5 text-xs" style={{ color: "var(--content-muted)" }}>
              {project.company}
            </div>
            <p className="mb-5 text-sm leading-relaxed" style={{ color: "var(--content-secondary)" }}>
              {project.description}
            </p>
            <div className="mb-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full px-3.5 py-1 text-xs font-medium"
                  style={{ border: "1px solid var(--border-color)", color: "var(--content-secondary)" }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {(project.related ?? []).map((group) => (
              <div key={group.group} className="project-related-group">
                <h4>{group.group}</h4>
                <ul>
                  {group.items.map((item, i) => {
                    const isObj = typeof item === "object" && item !== null;
                    const text = isObj ? item.text : item;
                    const tags = isObj ? item.tags : undefined;
                    return (
                      <li key={i}>
                        {text}
                        {tags && tags.length > 0 && (
                          <div className="project-related-tags">
                            {tags.map((tag) => (
                              <span key={tag}>{tag}</span>
                            ))}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
