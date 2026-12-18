interface LogoMarkProps {
  showLabel?: boolean;
  className?: string;
}

export function LogoMark({ showLabel = true, className = '' }: LogoMarkProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 30 30" className="h-7 w-7 shrink-0" aria-hidden="true" focusable="false">
        <rect x="4" y="8" width="1.6" height="15" fill="#d9d3c6" />
        <rect x="9" y="3" width="4.2" height="24" fill="#f2c94c" />
        <rect x="15.4" y="3" width="1.4" height="24" fill="#f2c94c" opacity="0.55" />
        <rect x="20.4" y="11" width="1.6" height="9" fill="#d9d3c6" />
        <rect x="25" y="7" width="1.6" height="16" fill="#d9d3c6" opacity="0.45" />
        <rect x="4" y="27.2" width="22.6" height="1.4" fill="#3b4049" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[22px] font-extrabold tracking-[0.1em] text-bone">
          GAR
        </span>
        {showLabel ? (
          <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            Portafolio
          </span>
        ) : null}
      </span>
    </span>
  );
}
