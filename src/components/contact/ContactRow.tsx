import type { LucideIcon } from 'lucide-react';

type Props = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  trailing: LucideIcon;
  onClick?: () => void;
  href?: string;
  download?: boolean;
};

/** One action in the contact menu: a link or a button with the same look. */
export function ContactRow({
  icon: Icon,
  title,
  subtitle,
  trailing: Trailing,
  onClick,
  href,
  download,
}: Props) {
  const content = (
    <>
      <span className="tile" aria-hidden="true">
        <Icon />
      </span>
      <span className="crow-text">
        <span className="ttl">{title}</span>
        <span className="sub">{subtitle}</span>
      </span>
      <Trailing className="trail" aria-hidden="true" />
    </>
  );

  if (href) {
    return (
      <a className="crow" href={href} download={download}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className="crow" onClick={onClick}>
      {content}
    </button>
  );
}
