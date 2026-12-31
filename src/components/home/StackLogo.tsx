import type { StackTool } from '@/data/stackTools';

type Props = { tool: StackTool; hidden?: boolean };

/** One brand logo. Duplicates in the loop are hidden from assistive tech. */
export function StackLogo({ tool, hidden = false }: Props) {
  return (
    <svg
      className="stack-logo"
      viewBox="0 0 24 24"
      role={hidden ? undefined : 'img'}
      aria-label={hidden ? undefined : tool.name}
      aria-hidden={hidden || undefined}
      focusable="false"
    >
      {!hidden && <title>{tool.name}</title>}
      <path d={tool.path} fill={tool.mono ? 'currentColor' : `#${tool.hex}`} />
    </svg>
  );
}
