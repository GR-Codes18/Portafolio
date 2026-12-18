import { focusItems } from '../../data/profile';
import { Reveal } from '../ui/Reveal';

export function About() {
  return (
    <section id="perfil" className="section-shell about-section relative overflow-hidden border-t border-line">
      <div className="about-rail" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="section-title">
                Cómo encaro
                <br />
                <span className="text-yellow">el trabajo.</span>
              </h2>
              <p className="about-lede">
                Me interesa el recorrido completo de un producto: entender el problema, ordenar
                los datos, construir la lógica y entregar una interfaz que se entienda. Estos son
                los criterios que se repiten en mis proyectos.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="focus-list">
              {focusItems.map((item, i) => (
                <Reveal key={item.index} delay={i * 90}>
                  <article className="focus-item">
                    <span className="focus-index" aria-hidden="true">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="focus-title">{item.title}</h3>
                      <p className="focus-text">{item.description}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
