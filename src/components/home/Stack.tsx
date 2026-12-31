import { StackMarquee } from './StackMarquee';

export function Stack() {
  return (
    <section className="sec" aria-labelledby="stack-label">
      <h2 id="stack-label" className="label">
        Stack
      </h2>
      <StackMarquee />
    </section>
  );
}
