import { StackMarquee } from './StackMarquee';

export function Stack() {
  return (
    <section className="sec" id="skills" aria-labelledby="stack-label">
      <h2 id="stack-label" className="label">
        Stack
      </h2>
      <StackMarquee />
    </section>
  );
}
