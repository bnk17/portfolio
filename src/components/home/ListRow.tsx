import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

type Target = { to: string; href?: never } | { href: string; to?: never };

type Props = Target & {
  leading: ReactNode;
  title: string;
  subtitle: string;
  external?: boolean;
};

/** A whole-row link: leading mark, title and subtitle, trailing arrow. */
export function ListRow({ leading, title, subtitle, external, ...target }: Props) {
  const content = (
    <>
      <span className="lrow-lead">{leading}</span>
      <span className="lrow-text">
        <span className="lrow-title">{title}</span>
        <span className="lrow-sub">{subtitle}</span>
      </span>
      <ArrowUpRight className="lrow-arrow" aria-hidden="true" />
    </>
  );

  if (target.to !== undefined) {
    return (
      <Link className="lrow" to={target.to}>
        {content}
      </Link>
    );
  }

  return (
    <a
      className="lrow"
      href={target.href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {content}
    </a>
  );
}
