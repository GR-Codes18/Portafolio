import { ArrowLeft, ArrowRight, ExternalLink, GitBranch } from 'lucide-react';
import { projectActions } from '../../data/profile';
import type { CSSVariables, Project } from '../../types/portfolio';
import { ContactActions } from '../ui/ContactActions';
import { ProjectSchematic } from '../ui/ProjectSchematic';
import { Reveal } from '../ui/Reveal';
import { SectionIntro } from '../ui/SectionIntro';
import { SpectrumRail } from '../ui/SpectrumRail';

interface ProjectsProps {
  projects: Project[];
  activeId: string;
  onSelect: (projectId: string) => void;
}

function padNumber(value: number): string {
  return String(value).padStart(2, '0');
}

export function Projects({ projects, activeId, onSelect }: ProjectsProps) {
  const activeIndex = Math.max(
    projects.findIndex((project) => project.id === activeId),
    0,
  );
  const activeProject = projects[activeIndex];
  const total = projects.length;
  const previous = projects[(activeIndex - 1 + total) % total];
  const next = projects[(activeIndex + 1) % total];

  return (
    <section id="proyectos" className="section-shell relative border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionIntro
            title={
              <>
                Cinco sistemas,
                <br />
                <span className="text-yellow">cinco líneas.</span>
              </>
            }
            description="Cada proyecto ocupa una línea del espectro. La línea doble es SIGEP CODAINI, el caso estrella; selecciona cualquier otra para abrir su placa."
          />
          <div className="mt-6 flex lg:justify-end">
            <ContactActions actions={projectActions} />
          </div>
        </Reveal>

        <Reveal className="mt-12" delay={80}>
          <SpectrumRail projects={projects} activeId={activeProject.id} onSelect={onSelect} />
        </Reveal>

        <div
          id="placa-proyecto"
          className="project-plate mt-6"
          style={{ '--line-color': activeProject.lineColor } as CSSVariables}
          role="region"
          aria-live="polite"
          aria-label={`Placa del proyecto ${activeProject.name}`}
        >
          <div key={activeProject.id} className="project-plate-inner">
            <div className="project-plate-top">
              <div className="project-plate-id">
                <span className="project-plate-num">
                  PLACA {padNumber(activeProject.index)}{' '}
                  <span className="text-muted">/ {padNumber(total)}</span>
                </span>
                <span
                  className={`project-badge${activeProject.isFlagship ? ' is-flagship' : ''}`}
                  style={{ '--line-color': activeProject.lineColor } as CSSVariables}
                >
                  <i aria-hidden="true" />
                  {activeProject.badge}
                </span>
              </div>
              <span className="project-plate-line">
                <i
                  aria-hidden="true"
                  style={{ backgroundColor: activeProject.lineColor }}
                />
                LÍNEA {padNumber(activeProject.index)}
              </span>
            </div>

            <div className="project-plate-grid">
              <div className="project-info">
                <p className="project-tagline" style={{ color: activeProject.lineColor }}>
                  {activeProject.tagline}
                </p>
                <h3 className="project-name">{activeProject.name}</h3>
                <p className="project-description">{activeProject.description}</p>

                <ul className="project-highlights">
                  {activeProject.highlights.map((highlight) => (
                    <li key={highlight}>
                      <span
                        className="project-highlight-mark"
                        style={{ backgroundColor: activeProject.lineColor }}
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-stack">
                  <p className="micro-label">Stack</p>
                  <ul className="project-stack-list">
                    {activeProject.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-links">
                  {activeProject.repoUrl ? (
                    <a
                      className="project-link"
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GitBranch className="size-4" aria-hidden="true" />
                      Repositorio
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="project-link is-pending">
                      <GitBranch className="size-4" aria-hidden="true" />
                      Repositorio · URL pendiente
                    </span>
                  )}
                  {activeProject.demoUrl ? (
                    <a
                      className="project-link"
                      href={activeProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="size-4" aria-hidden="true" />
                      Demo en vivo
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="project-link is-pending">
                      <ExternalLink className="size-4" aria-hidden="true" />
                      Demo · URL pendiente
                    </span>
                  )}
                </div>
              </div>

              <div className="project-visual">
                <ProjectSchematic project={activeProject} />
              </div>
            </div>

            <div className="project-plate-foot">
              <button
                type="button"
                className="project-nav-btn"
                onClick={() => onSelect(previous.id)}
                aria-label={`Placa anterior: ${previous.name}`}
              >
                <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
                <span className="project-nav-text">
                  <small>Anterior</small>
                  <strong>{previous.shortName}</strong>
                </span>
              </button>
              <span className="project-foot-axis" aria-hidden="true">
                <i style={{ backgroundColor: activeProject.lineColor }} />
              </span>
              <button
                type="button"
                className="project-nav-btn project-nav-btn-next"
                onClick={() => onSelect(next.id)}
                aria-label={`Siguiente placa: ${next.name}`}
              >
                <span className="project-nav-text">
                  <small>Siguiente</small>
                  <strong>{next.shortName}</strong>
                </span>
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
