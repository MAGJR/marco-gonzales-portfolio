"use client";

import { useState } from "react";
import type { Project } from "@/types/portfolio";

export function ProjectsCarousel({ projects, labels }: { projects: Project[]; labels: { previous: string; next: string; select: string; explore: string } }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex];
  const move = (direction: 1 | -1) => setActiveIndex((current) => (current + direction + projects.length) % projects.length);

  return (
    <div className="carousel" aria-label="Carrossel de projetos">
      <article className={`carousel-card carousel-card--${activeProject.accent}`}>
        <div className={`carousel-art${activeProject.previewUrl || activeProject.imageUrl ? " carousel-art--preview" : ""}`} aria-hidden="true">
          {activeProject.previewUrl ? <iframe title={`Preview de ${activeProject.name}`} src={activeProject.previewUrl} loading="lazy" /> : activeProject.imageUrl ? <img className="carousel-art__image" src={activeProject.imageUrl} alt="" loading="lazy" /> : <div className="carousel-art__mockup"><span /><span /><span /></div>}
          <span className="carousel-art__label">{activeProject.label}</span>
          <span className="carousel-art__hint">{labels.explore}</span>
          <span className="carousel-art__spark">✦</span>
        </div>
        <div className="carousel-card__body">
          <div><p className="eyebrow">{activeProject.eyebrow}</p><h3>{activeProject.name}</h3></div>
          <span className="carousel-counter">{String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
          <p>{activeProject.description}</p>
          <p className="carousel-detail">{activeProject.detail}</p>
          {activeProject.href && <a className="text-link" href={activeProject.href} target="_blank" rel="noreferrer">{activeProject.cta} ↗</a>}
        </div>
        <div className="carousel-controls"><button type="button" onClick={() => move(-1)} aria-label={labels.previous}>←</button><button type="button" onClick={() => move(1)} aria-label={labels.next}>→</button></div>
      </article>
      <div className="carousel-dots" role="tablist" aria-label={labels.select}>
        {projects.map((project, index) => <button type="button" role="tab" aria-selected={index === activeIndex} aria-label={`${labels.select}: ${project.name}`} className={index === activeIndex ? "is-active" : ""} onClick={() => setActiveIndex(index)} key={project.name} />)}
      </div>
    </div>
  );
}
