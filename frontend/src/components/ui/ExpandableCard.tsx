import { useId, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface ExpandableCardProps {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function ExpandableCard({
  title,
  subtitle,
  defaultOpen = false,
  children,
}: ExpandableCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const triggerId = useId();

  return (
    <div className={`expand-card ${open ? 'open' : ''}`}>
      <button
        id={triggerId}
        type="button"
        className="expand-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="expand-title-group">
          <span className="expand-title">{title}</span>
          {subtitle && <span className="expand-subtitle">{subtitle}</span>}
        </span>
        <ChevronDown size={18} className="expand-chevron" aria-hidden="true" />
      </button>
      {open && (
        <div id={panelId} role="region" aria-labelledby={triggerId} className="expand-body">
          {children}
        </div>
      )}
    </div>
  );
}
