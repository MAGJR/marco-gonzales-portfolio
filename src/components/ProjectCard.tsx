import type { Project } from "@/types/portfolio";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card project-card--${project.accent}${project.featured ? " project-card--featured" : ""}`}>
      <div className="project-art" aria-hidden="true">
        <span>{project.label}</span>
        {project.featured && <span className="project-art__spark">✦</span>}
      </div>
      <div className="project-card__body">
        <div>
          <p className="eyebrow">{project.eyebrow}</p>
          <h3>{project.name}</h3>
        </div>
        <span className="arrow">↗</span>
        <p className="project-card__description">{project.description}</p>
        <p className="project-card__detail">{project.detail}</p>
        {project.href && (
          <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
            {project.cta} <span>↗</span>
          </a>
        )}
      </div>
    </article>
  );
}
