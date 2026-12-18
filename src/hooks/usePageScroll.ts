import { useEffect, useState } from 'react';
import type { SectionId } from '../types/portfolio';

export interface PageScrollState {
  activeSection: SectionId;
  progress: number;
  isScrolled: boolean;
}

function readScrollState(sectionIds: SectionId[]): PageScrollState {
  const scrollY = window.scrollY;
  const viewport = window.innerHeight;
  const doc = document.documentElement;
  const maxScroll = Math.max(doc.scrollHeight - viewport, 1);
  const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
  const marker = scrollY + viewport * 0.38;

  let activeSection: SectionId = sectionIds[0];
  for (const id of sectionIds) {
    const element = document.getElementById(id);
    if (!element) continue;
    const top = element.getBoundingClientRect().top + scrollY;
    if (marker >= top - 8) activeSection = id;
  }

  if (scrollY + viewport >= doc.scrollHeight - 4) {
    activeSection = sectionIds[sectionIds.length - 1];
  }

  return { activeSection, progress, isScrolled: scrollY > 16 };
}

export function usePageScroll(sectionIds: SectionId[]): PageScrollState {
  const [state, setState] = useState<PageScrollState>({
    activeSection: sectionIds[0],
    progress: 0,
    isScrolled: false,
  });

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const next = readScrollState(sectionIds);
      setState((prev) => {
        const sameSection = prev.activeSection === next.activeSection;
        const sameProgress = Math.abs(prev.progress - next.progress) < 0.002;
        const sameScrolled = prev.isScrolled === next.isScrolled;
        return sameSection && sameProgress && sameScrolled ? prev : next;
      });
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    frame = window.requestAnimationFrame(update);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [sectionIds]);

  return state;
}
