import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { contactActions, navItems } from '../../data/profile';
import type { SectionId } from '../../types/portfolio';
import { LogoMark } from '../ui/LogoMark';

interface NavbarProps {
  activeSection: SectionId;
  progress: number;
  isScrolled: boolean;
}

export function Navbar({ activeSection, progress, isScrolled }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const emailAction = contactActions[0];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <a
          href="#portada"
          className="brand-link shrink-0"
          aria-label="GAR Portafolio — ir a la portada"
          onClick={closeMenu}
        >
          <LogoMark />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {emailAction.href ? (
            <a href={emailAction.href} className="btn-nav hidden sm:inline-flex">
              <span>Escribir por email</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="btn-nav is-pending hidden sm:inline-flex">
              <span>Escribir por email</span>
              <span className="action-pending-tag">pendiente</span>
            </span>
          )}
          <button
            type="button"
            className="nav-toggle lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <span
        className="nav-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <div
        id="menu-movil"
        className={`nav-mobile lg:hidden${open ? ' is-open' : ''}`}
        hidden={!open}
      >
        <nav className="flex flex-col" aria-label="Navegación móvil">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-mobile-link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={closeMenu}
              >
                <span>{item.label}</span>
                <span className="nav-mobile-index" aria-hidden="true">
                  {String(navItems.findIndex((navItem) => navItem.id === item.id) + 1).padStart(2, '0')}
                </span>
              </a>
            );
          })}
        </nav>
        {emailAction.href ? (
          <a
            href={emailAction.href}
            className="btn-primary btn-action mt-6 w-full justify-center"
            onClick={closeMenu}
          >
            <span>Escribir por email</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        ) : (
          <span className="btn-primary btn-action is-pending mt-6 w-full justify-center">
            <span>Escribir por email</span>
            <span className="action-pending-tag">pendiente</span>
          </span>
        )}
      </div>
    </header>
  );
}
