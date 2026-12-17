import type { Experience as ExperienceItem } from "@/types/portfolio";

export function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <div className="experience-list">
      {items.map((item) => (
        <article className="experience-item" key={`${item.company}-${item.period}`}>
          <div className="experience-item__meta">{item.period}</div>
          <span className="timeline-dot" aria-hidden="true" />
          <div className="experience-item__content">
            <p className="eyebrow">{item.company}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {item.highlights && <ul className="experience-highlights">{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
          </div>
        </article>
      ))}
    </div>
  );
}
