import { contactActions } from '../../data/profile';
import { projects } from '../../data/projects';
import type { CSSVariables } from '../../types/portfolio';
import { ContactActions } from '../ui/ContactActions';
import { Reveal } from '../ui/Reveal';

export function Contact() {
  return (
    <section id="contacto" className="contact-section relative overflow-hidden border-t border-line">
      <div className="contact-spectrum" aria-hidden="true">
        {projects.map((project, i) => (
          <span
            key={project.id}
            className={project.isFlagship ? 'is-flagship' : ''}
            style={
              {
                '--line-color': project.lineColor,
                '--pos': `${6 + i * 14}%`,
                height: `${Math.round(project.spectrumLevel * 100)}%`,
              } as CSSVariables
            }
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 pb-20 pt-24 sm:px-8 sm:pb-28 sm:pt-32 lg:px-10">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 className="section-title lg:col-span-7">
              ¿Construimos
              <br />
              <span className="text-yellow">algo juntos?</span>
            </h2>
            <p className="section-lede lg:col-span-4 lg:col-start-9 lg:mb-1">
              Para propuestas, oportunidades o consultas técnicas, puedes escribirme por correo
              o por WhatsApp, o revisar mi código y mi perfil profesional.
            </p>
          </div>
          <ContactActions actions={contactActions} className="mt-10" />
        </Reveal>
      </div>
    </section>
  );
}
