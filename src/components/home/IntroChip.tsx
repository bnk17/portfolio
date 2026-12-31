import { Flag, Scale, Sparkles, Users, type LucideIcon } from 'lucide-react';

export type ChipTone = 'green' | 'blue' | 'orange' | 'violet';

const ICONS: Record<ChipTone, LucideIcon> = {
  green: Users,
  blue: Scale,
  orange: Flag,
  violet: Sparkles,
};

type Props = { tone: ChipTone; phrase: string };

/**
 * Key phrase led by an icon chip. The chip and the phrase's first word sit in
 * one nowrap group, so the chip never ends a line on its own.
 */
export function IntroChip({ tone, phrase }: Props) {
  const Icon = ICONS[tone];
  const [first, ...rest] = phrase.split(' ');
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
