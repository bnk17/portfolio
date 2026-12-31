import { m, useReducedMotion } from 'framer-motion';
import { STACK_TOOLS } from '@/data/stackTools';
import { StackLogo } from './StackLogo';

const LOOP_SECONDS = 60;

/** Single-row logo marquee: seamless loop, paused for reduced motion. */
export function StackMarquee() {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <ul className="stack-static" aria-label="Stack">
        {STACK_TOOLS.map((tool) => (
          <li key={tool.name}>
            <StackLogo tool={tool} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="stack-marquee" role="list" aria-label="Stack">
      <m.div
        className="stack-track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: LOOP_SECONDS,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        {STACK_TOOLS.map((tool) => (
          <div key={tool.name} className="stack-item" role="listitem">
            <StackLogo tool={tool} />
          </div>
        ))}
        {STACK_TOOLS.map((tool) => (
          <div
            key={`dup-${tool.name}`}
            className="stack-item"
            aria-hidden="true"
          >
            <StackLogo tool={tool} hidden />
          </div>
        ))}
      </m.div>
    </div>
  );
}
