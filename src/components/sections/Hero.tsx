import { ArrowDown } from 'lucide-react';
import { contactActions } from '../../data/profile';
import type { CSSVariables, Profile, Project } from '../../types/portfolio';
import { ContactActions } from '../ui/ContactActions';

interface HeroProps {
  profile: Profile;
  projects: Project[];
  activeProjectId: string;
  onSelectProject: (projectId: string) => void;
}

export function Hero({ profile, projects, activeProjectId, onSelectProject }: HeroProps) {
  return (
    <section id="portada" className="hero-section relative overflow-hidden">
      <div className="hero-field" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="hero-grid grid items-center gap-12 pb-10 pt-10 sm:pb-12 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pb-12 lg:pt-14">
          <div className="hero-copy lg:col-span-7">
            <h1 className="hero-name hero-rise" style={{ '--d': '0ms' } as CSSVariables}>
              {profile.nameLines.map((line, i) => (
                <span key={line} className="hero-name-line">
                  {line}
                  {i === profile.nameLines.length - 1 ? (
                    <span className="hero-name-dot">.</span>
                  ) : null}
                </span>
              ))}
            </h1>

            <p className="hero-role hero-rise" style={{ '--d': '180ms' } as CSSVariables}>
              <span className="hero-role-mark" aria-hidden="true" />
              {profile.role}
            </p>

            <p className="hero-summary hero-rise" style={{ '--d': '260ms' } as CSSVariables}>
              {profile.summary}
            </p>

            <div className="hero-rise" style={{ '--d': '340ms' } as CSSVariables}>
              <ContactActions actions={contactActions} className="hero-actions" />
            </div>
          </div>

          <div
            className="hero-visual hero-rise lg:col-span-5"
            style={{ '--d': '220ms' } as CSSVariables}
          >
            <div className="hero-rail" aria-hidden="true">
              {projects.map((project) => (
                <span
                  key={project.id}
                  className={`hero-rail-line${project.isFlagship ? ' is-flagship' : ''}`}
                  style={
                    {
                      '--line-color': project.lineColor,
                      '--h': `${Math.round(project.spectrumLevel * 100)}%`,
                    } as CSSVariables
                  }
                />
              ))}
            </div>

            <figure className="photo-plate">
              <div className="photo-plate-top">
                <span>PLACA 00 - RETRATO</span>
                <span>{profile.location}</span>
              </div>
              <div className="photo-plate-well">
                {profile.photoUrl ? (
                  <img src={profile.photoUrl} alt={profile.photoAlt} className="photo-plate-image" />
                ) : (
                  <div
                    className="photo-placeholder"
                    role="img"
                    aria-label="Retrato de Gabriel Andre Romero Rosales pendiente de publicar"
                  >
                    <span className="photo-grid" aria-hidden="true" />
                    <span className="photo-initials" aria-hidden="true">
                      GAR
                    </span>
                    <span className="photo-reticle" aria-hidden="true">
                      <i />
                    </span>
                    <span className="photo-corner tl" aria-hidden="true" />
                    <span className="photo-corner tr" aria-hidden="true" />
                    <span className="photo-corner bl" aria-hidden="true" />
                    <span className="photo-corner br" aria-hidden="true" />
                    <span className="photo-pending">
                      <i aria-hidden="true" />
                      FOTO PENDIENTE
                    </span>
                    <span className="photo-hint">Retrato pendiente de publicar</span>
                  </div>
                )}
              </div>
              <div className="photo-plate-foot" aria-hidden="true">
                <span>00</span>
                <span className="photo-plate-rule" />
                <span>RETRATO</span>
              </div>
            </figure>
          </div>
        </div>

        <div className="hero-spectrum-wrap hero-rise" style={{ '--d': '460ms' } as CSSVariables}>
          <div className="hero-spectrum-head">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Espectro de proyectos
            </span>
            <a href="#proyectos" className="hero-spectrum-link">
              Bajar al espectro
              <ArrowDown className="size-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="hero-spectrum" role="group" aria-label="Índice rápido de proyectos">
            {projects.map((project) => {
              const isActive = project.id === activeProjectId;
              return (
                <button
                  key={project.id}
                  type="button"
                  className={[
                    'hero-spectrum-item',
                    isActive ? 'is-active' : '',
                    project.isFlagship ? 'is-flagship' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={
                    {
                      '--line-color': project.lineColor,
                      '--h': `${Math.round(project.spectrumLevel * 100)}%`,
                    } as CSSVariables
                  }
                  aria-label={`Ver ${project.name} en la sección de proyectos`}
                  onClick={() => onSelectProject(project.id)}
                >
                  <span className="hero-spectrum-line-wrap" aria-hidden="true">
                    <span className="hero-spectrum-line" />
                    {project.isFlagship ? (
                      <span className="hero-spectrum-line hero-spectrum-line-twin" />
                    ) : null}
                  </span>
                  <span className="hero-spectrum-index" aria-hidden="true">
                    {String(project.index).padStart(2, '0')}
                  </span>
                  <span className="hero-spectrum-name">{project.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
