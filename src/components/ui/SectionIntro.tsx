import type { ReactNode } from 'react';

interface SectionIntroProps {
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}

export function SectionIntro({ title, description, className = '' }: SectionIntroProps) {
  return (
    <div className={`flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-14 ${className}`}>
      <div className="max-w-3xl">
        <h2 className="section-title">{title}</h2>
      </div>
      {description ? <p className="section-lede lg:mb-1 lg:max-w-[38ch]">{description}</p> : null}
    </div>
  );
}
