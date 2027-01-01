import type { PointerEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type ExperienceRowProps = {
  company: string;
  suffix: string;
  role: string;
  dates: string;
  location: string;
  summary: string;
  current: boolean;
  currentLabel: string;
  dimmed: boolean;
  active: boolean;
  onEnter: (e: PointerEvent) => void;
  onLeave: (e: PointerEvent) => void;
};

export function ExperienceRow({
  company,
  suffix,
  role,
  dates,
  location,
  summary,
  current,
  currentLabel,
  dimmed,
  active,
  onEnter,
  onLeave,
}: ExperienceRowProps) {
  const reduce = useReducedMotion();
  const duration = reduce ? 0 : 0.25;

  return (
    <motion.li
      className="xrow"
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      animate={{ opacity: dimmed ? 0.45 : 1 }}
      transition={{ duration }}
    >
      <motion.span
        className="xrow-bg"
        aria-hidden="true"
        animate={{ opacity: active ? 1 : 0 }}
        transition={{ duration }}
      />
      <div className="xgrid">
        <div className="xleft">
          <div className="xco">
            <h3 className="xco-name">
              {company}
              {suffix && <span className="xco-suffix"> {suffix}</span>}
            </h3>
            {current && (
              <span className="xbadge">
                <span className="xbadge-dot" aria-hidden="true" />
                {currentLabel}
              </span>
            )}
          </div>
          <p className="xrole">{role}</p>
        </div>
        <div className="xd">
          <span>{dates}</span>
          <span className="xd-loc">{location}</span>
        </div>
        <p className="xsum">{summary}</p>
      </div>
    </motion.li>
  );
}
