import { ArrowUpRight, Mail } from 'lucide-react';
import type { ContactAction } from '../../types/portfolio';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './BrandIcons';

interface ContactActionsProps {
  actions: ContactAction[];
  className?: string;
}

function ActionIcon({ icon }: { icon: ContactAction['icon'] }) {
  if (icon === 'mail') return <Mail className="size-[18px] shrink-0" aria-hidden="true" />;
  if (icon === 'whatsapp') return <WhatsAppIcon className="size-[18px] shrink-0" />;
  if (icon === 'github') return <GitHubIcon className="size-[18px] shrink-0" />;
  return <LinkedInIcon className="size-[18px] shrink-0" />;
}

export function ContactActions({ actions, className = '' }: ContactActionsProps) {
  return (
    <ul className={`flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center ${className}`}>
      {actions.map((action) => {
        const kindClass = action.kind === 'primary' ? 'btn-primary' : 'btn-outline';
        if (!action.href) {
          return (
            <li key={action.id}>
              <span className={`btn-action is-pending ${kindClass}`}>
                <ActionIcon icon={action.icon} />
                <span>{action.label}</span>
                <span className="action-pending-tag">pendiente</span>
              </span>
            </li>
          );
        }
        const external = /^https?:\/\//.test(action.href);
        return (
          <li key={action.id}>
            <a
              href={action.href}
              className={`btn-action group ${kindClass}`}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <ActionIcon icon={action.icon} />
              <span>{action.label}</span>
              <ArrowUpRight
                className="size-4 shrink-0 opacity-70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
