import { useState, type PointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { ExperienceRow } from './ExperienceRow';

const ROLES = [
  { id: 'mywip', current: true },
  { id: 'propershot', current: false },
  { id: 'decathlon', current: false },
] as const;

/** Hover focus applies to mouse only, so touch never dims the list. */
export function Experience() {
  const { t } = useTranslation();
  const [hovered, setHovered] = useState<number | null>(null);

  const handleEnter = (index: number) => (e: PointerEvent) => {
    if (e.pointerType === 'mouse') setHovered(index);
  };
  const handleLeave = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') setHovered(null);
  };

  return (
    <section
      className="sec sec-tight"
      id="experience"
      aria-labelledby="experience-label"
    >
      <h2 id="experience-label" className="label">
        {t('experience.label')}
      </h2>
      <ul className="xlist">
        {ROLES.map(({ id, current }, index) => (
          <ExperienceRow
            key={id}
            company={t(`experience.${id}.company`)}
            suffix={t(`experience.${id}.suffix`, { defaultValue: '' })}
            role={t(`experience.${id}.role`)}
            dates={t(`experience.${id}.dates`)}
            location={t(`experience.${id}.location`)}
            summary={t(`experience.${id}.summary`)}
            current={current}
            currentLabel={t('experience.current')}
            dimmed={hovered !== null && hovered !== index}
            active={hovered === index}
            onEnter={handleEnter(index)}
            onLeave={handleLeave}
          />
        ))}
      </ul>
    </section>
  );
}
