import { ArrowUp } from 'lucide-react';
import { navItems } from '../../data/profile';
import { LogoMark } from '../ui/LogoMark';

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#101114]">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="flex items-center gap-4">
          <LogoMark showLabel={false} />
          <span className="h-8 w-px bg-line" aria-hidden="true" />
          <p className="footer-note">Hecho con React, TypeScript y Tailwind CSS.</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav aria-label="Secciones del portafolio" className="flex flex-wrap gap-x-5 gap-y-2">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="footer-link">
                {item.label}
              </a>
            ))}
          </nav>
          <a href="#portada" className="footer-top" aria-label="Volver al inicio de la página">
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
