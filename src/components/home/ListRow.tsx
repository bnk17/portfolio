import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

type Props = {
  leading: ReactNode;
  title: string;
  subtitle: string;
  to: string;
};

/** A whole-row router link: leading mark, title and subtitle, trailing arrow. */
export function ListRow({ leading, title, subtitle, to }: Props) {
  return (
    <Link className="lrow" to={to}>
      <span className="lrow-lead">{leading}</span>
      <span className="lrow-text">
        <span className="lrow-title">{title}</span>
        <span className="lrow-sub">{subtitle}</span>
      </span>
      <ArrowUpRight className="lrow-arrow" aria-hidden="true" />
    </Link>
  );
}
