import { useCallback, useState } from 'react';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';
import { Hero } from './components/sections/Hero';
import { Navbar } from './components/sections/Navbar';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { flagshipProject, projects } from './data/projects';
import { profile } from './data/profile';
import { usePageScroll } from './hooks/usePageScroll';
import type { SectionId } from './types/portfolio';

const SECTION_IDS: SectionId[] = ['portada', 'proyectos', 'stack', 'perfil', 'contacto'];

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState<string>(flagshipProject.id);
  const { activeSection, progress, isScrolled } = usePageScroll(SECTION_IDS);

  const handleHeroSelect = useCallback((projectId: string) => {
    setActiveProjectId(projectId);
    const target = document.getElementById('proyectos');
    if (!target) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }, []);

  return (
    <div className="site min-h-screen bg-ground text-bone">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Navbar activeSection={activeSection} progress={progress} isScrolled={isScrolled} />
      <main id="contenido">
        <Hero
          profile={profile}
          projects={projects}
          activeProjectId={activeProjectId}
          onSelectProject={handleHeroSelect}
        />
        <Projects projects={projects} activeId={activeProjectId} onSelect={setActiveProjectId} />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
