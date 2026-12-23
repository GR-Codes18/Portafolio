import type { CSSVariables, Project } from '../../types/portfolio';

interface SpectrumRailProps {
  projects: Project[];
  activeId: string;
  onSelect: (projectId: string) => void;
}

export function SpectrumRail({ projects, activeId, onSelect }: SpectrumRailProps) {
  return (
    <div className="spectrum-panel">
      <div className="spectrum-head">
        <span className="spectrum-head-label">
          <i className="spectrum-head-tick" aria-hidden="true" />
          Espectro de proyectos
        </span>
        <span className="spectrum-head-hint">Selecciona una línea</span>
      </div>
      <div
        className="spectrum-plot"
        role="group"
        aria-label="Selector de proyectos por línea espectral"
      >
        <div className="spectrum-grid" aria-hidden="true" />
        <div className="spectrum-axis" aria-hidden="true" />
        <div
          className="spectrum-cols"
          style={{ '--project-count': projects.length } as CSSVariables}
        >
          {projects.map((project, i) => {
            const isActive = project.id === activeId;
            const height = `${Math.round(project.spectrumLevel * 100)}%`;
            return (
              <button
                key={project.id}
                type="button"
                className={[
                  'spectrum-item',
                  isActive ? 'is-active' : '',
                  project.isFlagship ? 'is-flagship' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={
                  {
                    '--line-color': project.lineColor,
                    '--line-delay': `${120 + i * 70}ms`,
                  } as CSSVariables
                }
                aria-pressed={isActive}
                aria-controls="placa-proyecto"
                aria-label={`Placa ${String(project.index).padStart(2, '0')}: ${project.name}`}
                onClick={() => onSelect(project.id)}
              >
                <span className="spectrum-line-wrap" aria-hidden="true">
                  <span className="spectrum-bloom" style={{ height }} />
                  <span className="spectrum-line" style={{ height }} />
                  {project.isFlagship ? (
                    <span className="spectrum-line spectrum-line-twin" style={{ height: '88%' }} />
                  ) : null}
                </span>
                <span className="spectrum-index" aria-hidden="true">
                  {String(project.index).padStart(2, '0')}
                </span>
                <span className="spectrum-name">{project.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
