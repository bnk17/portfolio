import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

type Props = { icon: LucideIcon; children?: ReactNode };

/** One safeguard in the human-in-the-loop list: a small icon kept with its first word. */
export function GateItem({ icon: Icon, children }: Props) {
  return (
    <span className="nw gate-item">
      <Icon size={12} strokeWidth={2} aria-hidden="true" className="gate-i" />
      {children}
    </span>
  );
}
