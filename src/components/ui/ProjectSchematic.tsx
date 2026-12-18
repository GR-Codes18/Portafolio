import type { ComponentType } from 'react';
import type { CSSVariables, Project, SchematicKind } from '../../types/portfolio';

function SigepSchematic() {
  const layers = ['Presentación', 'Aplicación', 'Dominio', 'Infraestructura'];
  const columns = [
    { name: 'Postulantes', cards: 3, active: false },
    { name: 'Revisión', cards: 2, active: true },
    { name: 'Entrevista', cards: 2, active: false },
    { name: 'Práctica', cards: 1, active: false },
  ];

  return (
    <div className="sch-sigep">
      <div className="sch-col sch-sigep-layers-col">
        <p className="sch-label">Arquitectura en capas</p>
        <ul className="sch-layers">
          {layers.map((layer, i) => (
            <li key={layer}>
              <span className="sch-step">0{i + 1}</span>
              <span>{layer}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="sch-col sch-col-wide">
        <p className="sch-label">Flujo Kanban</p>
        <div className="sch-kanban">
          {columns.map((column) => (
            <div
              key={column.name}
              className={`sch-kanban-col${column.active ? ' is-active' : ''}`}
            >
              <span className="sch-kanban-title">{column.name}</span>
              {Array.from({ length: column.cards }).map((_, i) => (
                <span
                  key={i}
                  className="sch-kanban-card"
                  style={{ width: `${78 - i * 14}%` }}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="sch-explain">
          <p className="sch-label">Evaluación de CVs · IA explicable</p>
          <ul className="sch-criteria">
            {['Criterio 01', 'Criterio 02', 'Criterio 03'].map((criterion, i) => (
              <li key={criterion}>
                <i className="sch-check" />
                <span>{criterion}</span>
                <i className="sch-criterion-bar" style={{ width: `${58 - i * 10}%` }} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ErpSchematic() {
  const tabs = ['Catálogos', 'Seguridad', 'Inventario', 'Compras'];
  const modules = [
    { code: 'M-01', name: 'Mantenimiento', rows: 3 },
    { code: 'M-02', name: 'Usuarios y roles', rows: 2 },
    { code: 'M-03', name: 'Inventario', rows: 3 },
    { code: 'M-04', name: 'Compras', rows: 2 },
  ];

  return (
    <div className="sch-erp">
      <div className="sch-tabs">
        {tabs.map((tab, i) => (
          <span key={tab} className={i === 0 ? 'is-active' : ''}>
            {tab}
          </span>
        ))}
      </div>
      <div className="sch-modules">
        {modules.map((module) => (
          <div key={module.code} className="sch-module">
            <div className="sch-module-head">
              <span>{module.code}</span>
              <strong>{module.name}</strong>
            </div>
            {Array.from({ length: module.rows }).map((_, i) => (
              <div key={i} className="sch-module-row">
                <i className="sch-dot" />
                <span className="sch-skel" style={{ width: `${80 - i * 17}%` }} />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="sch-footnotes">
        <span>MSW · datos simulados</span>
        <span>Zod · validación de esquemas</span>
      </div>
    </div>
  );
}

function CloudOpsSchematic() {
  const costs = [
    { label: 'Cómputo', width: 78 },
    { label: 'Almacenamiento', width: 46 },
    { label: 'Base de datos', width: 62 },
    { label: 'Red', width: 28 },
  ];

  return (
    <div className="sch-cloudops">
      <div className="sch-col">
        <p className="sch-label">Arquitectura en AWS</p>
        <div className="sch-arch">
          <div className="sch-node">
            <small>01</small>
            Frontend
          </div>
          <span className="sch-link" />
          <div className="sch-node">
            <small>02</small>
            Servicios
          </div>
          <span className="sch-link" />
          <div className="sch-node is-accent">
            <small>03</small>
            Datos
          </div>
        </div>
        <div className="sch-arch-extra">
          <div className="sch-node">
            <small>04</small>
            Almacenamiento
          </div>
          <div className="sch-node">
            <small>05</small>
            Red
          </div>
        </div>
      </div>
      <div className="sch-col sch-col-wide">
        <p className="sch-label">Estimación de costos</p>
        <div className="sch-costs">
          {costs.map((cost) => (
            <div key={cost.label} className="sch-cost-row">
              <span>{cost.label}</span>
              <div className="sch-bar">
                <i style={{ width: `${cost.width}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="sch-estimate">
          <p className="sch-label">Estimado del escenario</p>
          <div className="sch-bar sch-bar-lg">
            <i style={{ width: '68%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function MercamaxSchematic() {
  const rows = ['id,zona,ventas', '01,Lima,120', '02,Callao,80', '03,Sur,95', '04,Norte,64'];
  const steps = ['Parsear con PapaParse', 'Limpiar vacíos', 'Normalizar tipos', 'Agrupar'];
  const bars = [42, 68, 54, 86, 60, 74];

  return (
    <div className="sch-mercamax">
      <div className="sch-col">
        <p className="sch-label">CSV de entrada</p>
        <div className="sch-code">
          {rows.map((row, i) => (
            <span key={row} className={i === 0 ? 'is-head' : ''}>
              {row}
            </span>
          ))}
        </div>
      </div>
      <div className="sch-col sch-mercamax-steps">
        <p className="sch-label">Limpieza</p>
        <ol className="sch-steps">
          {steps.map((step, i) => (
            <li key={step}>
              <span>0{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>
      <div className="sch-col">
        <p className="sch-label">Visualización</p>
        <div className="sch-bars">
          {bars.map((bar, i) => (
            <i key={i} style={{ height: `${bar}%` }} />
          ))}
        </div>
        <div className="sch-axis">
          <span>CSV</span>
          <span>Limpio</span>
          <span>Gráfico</span>
        </div>
      </div>
    </div>
  );
}

function SivopSchematic() {
  const options = ['Opción A', 'Opción B', 'Opción C'];
  const steps = ['Identificación', 'Selección', 'Confirmación'];

  return (
    <div className="sch-sivop">
      <div className="sch-ballot">
        <div className="sch-ballot-head">
          <span>Papeleta digital</span>
          <span>SIVOP 2026</span>
        </div>
        {options.map((option, i) => (
          <div key={option} className={`sch-option${i === 1 ? ' is-selected' : ''}`}>
            <i className="sch-radio" />
            <span>{option}</span>
            <small>{String(i + 1).padStart(2, '0')}</small>
          </div>
        ))}
        <div className="sch-ballot-foot">
          <span>Vista esquemática</span>
          <i />
        </div>
      </div>
      <div className="sch-col">
        <p className="sch-label">Flujo de elección</p>
        <ol className="sch-flow">
          {steps.map((step, i) => (
            <li key={step}>
              <span>0{i + 1}</span>
              <strong>{step}</strong>
            </li>
          ))}
        </ol>
        <div className="sch-tags">
          <span>React</span>
          <span>Spring Boot</span>
          <span>PostgreSQL</span>
        </div>
      </div>
    </div>
  );
}

const HAND_LANDMARKS: Array<[number, number]> = [
  [100, 188],
  [76, 158],
  [58, 136],
  [48, 114],
  [40, 94],
  [78, 124],
  [68, 88],
  [62, 66],
  [58, 46],
  [100, 118],
  [100, 80],
  [100, 56],
  [100, 34],
  [122, 124],
  [130, 88],
  [136, 66],
  [140, 48],
  [140, 136],
  [154, 108],
  [162, 90],
  [168, 74],
];

const HAND_BONES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [0, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [0, 13],
  [13, 14],
  [14, 15],
  [15, 16],
  [0, 17],
  [17, 18],
  [18, 19],
  [19, 20],
  [5, 9],
  [9, 13],
  [13, 17],
];

const HAND_TIPS = new Set([4, 8, 12, 16, 20]);

function VocalesSchematic() {
  const vowels = ['A', 'E', 'I', 'O', 'U'];

  return (
    <div className="sch-vocales">
      <div className="sch-cam">
        <span className="sch-cam-tag">CÁMARA · NAVEGADOR</span>
        <svg viewBox="0 0 200 200" className="sch-hand">
          {HAND_BONES.map(([from, to], i) => (
            <line
              key={i}
              x1={HAND_LANDMARKS[from][0]}
              y1={HAND_LANDMARKS[from][1]}
              x2={HAND_LANDMARKS[to][0]}
              y2={HAND_LANDMARKS[to][1]}
            />
          ))}
          {HAND_LANDMARKS.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={HAND_TIPS.has(i) ? 5 : 3.6}
              className={HAND_TIPS.has(i) ? 'is-tip' : ''}
            />
          ))}
        </svg>
        <span className="sch-cam-corner tl" />
        <span className="sch-cam-corner tr" />
        <span className="sch-cam-corner bl" />
        <span className="sch-cam-corner br" />
      </div>
      <div className="sch-col">
        <p className="sch-label">Vocales reconocidas</p>
        <div className="sch-vowels">
          {vowels.map((vowel, i) => (
            <span key={vowel} className={i === 0 ? 'is-active' : ''}>
              {vowel}
            </span>
          ))}
        </div>
        <div className="sch-confidence">
          <p className="sch-label">Salida del modelo</p>
          <div className="sch-bar">
            <i style={{ width: '76%' }} />
          </div>
        </div>
        <div className="sch-tags">
          <span>TensorFlow.js</span>
          <span>MediaPipe Hands</span>
        </div>
      </div>
    </div>
  );
}

function DesercionSchematic() {
  const pipeline = ['Dataset', 'Entrenamiento', 'Predicción', 'Dashboard'];
  const bars = [38, 64, 52, 78, 46, 70, 58];

  return (
    <div className="sch-desercion">
      <div className="sch-col">
        <p className="sch-label">Pipeline supervisado</p>
        <ol className="sch-pipeline">
          {pipeline.map((stage, i) => (
            <li key={stage}>
              <span>0{i + 1}</span>
              <strong>{stage}</strong>
            </li>
          ))}
        </ol>
        <div className="sch-tags">
          <span>Python</span>
          <span>Flask</span>
          <span>React</span>
        </div>
      </div>
      <div className="sch-col sch-col-wide">
        <p className="sch-label">Dashboard de predicción</p>
        <div className="sch-dashboard">
          <div className="sch-dash-head">
            <span>Distribución de riesgo</span>
            <i />
          </div>
          <div className="sch-bars sch-bars-lg">
            {bars.map((bar, i) => (
              <i
                key={i}
                style={{ height: `${bar}%` }}
                className={i === 3 ? 'is-accent' : ''}
              />
            ))}
          </div>
          <div className="sch-dash-legend">
            <span>
              <i className="is-accent" />
              Predicción
            </span>
            <span>
              <i />
              Base
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const SCHEMATICS: Record<SchematicKind, ComponentType> = {
  sigep: SigepSchematic,
  erp: ErpSchematic,
  cloudops: CloudOpsSchematic,
  mercamax: MercamaxSchematic,
  sivop: SivopSchematic,
  vocales: VocalesSchematic,
  desercion: DesercionSchematic,
};

interface ProjectSchematicProps {
  project: Project;
}

export function ProjectSchematic({ project }: ProjectSchematicProps) {
  const Body = SCHEMATICS[project.schematic];
  const plateCode = String(project.index).padStart(2, '0');

  return (
    <figure className="schematic" style={{ '--accent': project.lineColor } as CSSVariables}>
      <div className="schematic-bar">
        <span className="schematic-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="schematic-bar-title">{project.schematicLabel}</span>
        <span className="schematic-bar-code">PLACA {plateCode}</span>
      </div>
      {project.imageUrl ? (
        <img
          src={project.imageUrl}
          alt={`Captura de ${project.name}`}
          className="schematic-image"
          loading="lazy"
        />
      ) : (
        <div
          className="schematic-body"
          role="img"
          aria-label={`Esquema referencial de ${project.name}: ${project.schematicCaption}`}
        >
          <div className="schematic-inner" aria-hidden="true">
            <Body />
          </div>
        </div>
      )}
      <figcaption className="schematic-caption">{project.schematicCaption}</figcaption>
    </figure>
  );
}
