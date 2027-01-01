import { Children, type ReactNode } from 'react';
import { Flag, Scale, Sparkles, Users, type LucideIcon } from 'lucide-react';

export type ChipTone = 'green' | 'blue' | 'orange' | 'violet';

const ICONS: Record<ChipTone, LucideIcon> = {
  green: Users,
  blue: Scale,
  orange: Flag,
  violet: Sparkles,
};

type Props = { tone: ChipTone; children: ReactNode };

/**
 * Key phrase led by an icon chip. The chip and the phrase's first word sit in
 * one nowrap group, so the chip never ends a line on its own.
 */
export function IntroChip({ tone, children }: Props) {
  const Icon = ICONS[tone];
  // Trans hands the tag's text over as a node list; the phrase is plain text.
  const [first, ...rest] = Children.toArray(children).join('').split(' ');
  return (
    <strong className="hero-key">
      <span className="nw">
        <span className={`chip-i chip-${tone}`} aria-hidden="true">
          <Icon size={13} strokeWidth={2.2} />
        </span>
        {first}
      </span>{' '}
      {rest.join(' ')}
    </strong>
  );
}
