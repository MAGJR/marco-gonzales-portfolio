"use client";

import { useEffect, useState } from "react";
import { Experience } from "@/components/Experience";
import { ProjectsCarousel } from "@/components/ProjectsCarousel";
import { profile } from "@/data/portfolio";
import { copy, localizedContent, type Locale } from "@/data/i18n";

function initialLocale(): Locale {
  if (typeof window === "undefined") return "pt-BR";
  const saved = window.localStorage.getItem("portfolio-locale");
  if (saved === "pt-BR" || saved === "en") return saved;
  return navigator.language.toLowerCase().startsWith("pt") ? "pt-BR" : "en";
}

export default function Home() {
  const [locale, setLocale] = useState<Locale>("pt-BR");
  useEffect(() => setLocale(initialLocale()), []);
  const labels = copy[locale];
  const content = localizedContent(locale);
  const changeLocale = (next: Locale) => { setLocale(next); window.localStorage.setItem("portfolio-locale", next); };
  return (
    <main>
      <div className="locale-toggle" aria-label="Selecionar idioma"><button type="button" className={locale === "pt-BR" ? "is-active" : ""} onClick={() => changeLocale("pt-BR")}>PT-BR</button><button type="button" className={locale === "en" ? "is-active" : ""} onClick={() => changeLocale("en")}>EN</button></div>
      <section className="hero shell" id="inicio">
        <div className="hero__copy">
          <p className="kicker">{labels.greeting}</p>
          <h1>Marco Gonzales <span>:)</span></h1>
          <p className="hero__intro">{labels.intro}</p>
          <div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={`mailto:${profile.email}`}>E-mail ↗</a></div>
        </div>
        <div className="hero__illustration" aria-label="Ilustração de um computador" role="img"><div className="terminal"><span>›_</span></div><i /><i /><i /></div>
      </section>

      <section className="about section shell" id="sobre">
        <div className="section-heading"><div><p className="kicker">{labels.aboutKicker}</p><h2>{labels.aboutTitle}</h2></div><span className="section-index">02 / 05</span></div>
        <div className="about-grid"><p className="about-lead">{labels.aboutLead}</p><div className="about-side"><p>{labels.aboutText}</p><div className="about-traits"><span>curioso</span><span>otimista</span><span>disciplinado</span></div></div></div>
      </section>

      <section className="section shell" id="projetos">
        <div className="section-heading"><div><p className="kicker">{labels.projectsKicker}</p><h2>{labels.projectsTitle}</h2></div><span className="section-index">03 / 05</span></div>
        <ProjectsCarousel projects={content.projects} labels={{ previous: labels.previous, next: labels.next, select: labels.selectProject, explore: labels.explore }} />
        <div className="tech-stack" aria-label="Technologies and platforms">
          <div className="tech-stack__heading"><span className="kicker">{labels.stack}</span><span className="tech-stack__note">{labels.stackNote}</span></div>
          <div className="tech-groups">
            {content.technologyGroups.map((group) => <div className="tech-group" key={group.label}>
              <p>{group.label}</p>
              <div className="tech-items">{group.items.map((technology) => <span className="tech-item" key={technology.name}>{"iconUrl" in technology && <span className="tech-item__icon" aria-hidden="true"><img src={technology.iconUrl} alt="" /></span>}{technology.name}</span>)}</div>
            </div>)}
          </div>
          <div className="platform-experience"><p>{labels.delivery}</p>{content.platformExperience.map((platform) => <span key={platform}>↗ {locale === "en" ? platform.replace("Publicação na ", "Publishing on ") : platform}</span>)}</div>
        </div>
      </section>

      <section className="section section--experience shell" id="experiencia">
        <div className="section-heading"><div><p className="kicker">{labels.experienceKicker}</p><h2>{labels.experienceTitle}</h2></div><span className="section-index">04 / 05</span></div>
        <Experience items={content.experiences} />
      </section>

      <section className="contact shell" id="contato">
        <div><p className="kicker">05: próximo passo</p><h2>{labels.contactTitle}</h2><p>{labels.contactText}</p></div>
        <div className="contact-links"><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></div>
      </section>
      <footer className="footer shell"><span>Marco Gonzales :)</span><a href={`mailto:${profile.email}`}>{profile.email}</a><span>{labels.footer}</span></footer>
    </main>
  );
}
