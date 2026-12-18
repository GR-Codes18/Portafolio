import { techGroups } from '../../data/skills';
import { Reveal } from '../ui/Reveal';
import { SectionIntro } from '../ui/SectionIntro';

export function Skills() {
  return (
    <section id="stack" className="section-shell border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionIntro
            title={
              <>
                Herramientas
                <br />
                <span className="text-yellow">y tecnologías.</span>
              </>
            }
            description="Lo que uso para construir y desplegar: lenguajes, frameworks, bases de datos, servicios y asistencia de IA en el flujo de trabajo."
          />
        </Reveal>

        <div className="mt-14 border-t border-line">
          {techGroups.map((group, groupIndex) => (
            <Reveal key={group.id} delay={groupIndex * 40}>
              <div className="tech-group grid gap-6 border-b border-line py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
                <div className="lg:col-span-3">
                  <div className="tech-group-head">
                    <h3 className="tech-group-title">{group.label}</h3>
                    <span className="tech-group-count">
                      {String(group.items.length).padStart(2, '0')} piezas
                    </span>
                  </div>
                  <p className="tech-group-note">{group.note}</p>
                </div>

                <ul className="tech-tiles lg:col-span-9">
                  {group.items.map((item) => (
                    <li key={item.name} className="tech-tile">
                      <span className="tech-tile-icon" aria-hidden="true">
                        <img src={item.icon} alt="" width={28} height={28} loading="lazy" />
                      </span>
                      <span className="tech-tile-name">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
