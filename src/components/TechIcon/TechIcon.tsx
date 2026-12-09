import type { ReactNode } from 'react';
import type { TechIconName } from '../../data/about';

interface LabelProps {
  x?: number;
  y: number;
  size: number;
  children: string;
}

/* Small text drawn inside an icon, e.g. "C#" or "JS" */
function Label({ x = 12, y, size, children }: LabelProps) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight="700"
      textAnchor="middle"
      fill="currentColor"
      stroke="none"
      fontFamily="'Geist Mono Variable', monospace"
    >
      {children}
    </text>
  );
}

const icons: Record<TechIconName, ReactNode> = {
  csharp: (
    <>
      <path d="M12 2.5 20.5 7.25v9.5L12 21.5l-8.5-4.75v-9.5Z" />
      <Label y={15} size={7.5}>C#</Label>
    </>
  ),
  dotnet: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <Label y={14.4} size={6.2}>.NET</Label>
    </>
  ),
  sql: (
    <>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13" />
      <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
    </>
  ),
  javascript: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <Label x={15} y={18} size={7}>JS</Label>
    </>
  ),
  angular: (
    <>
      <path d="M12 2.5 20.5 5.5l-1.3 11.5L12 21.5l-7.2-4.5L3.5 5.5Z" />
      <path d="M8.6 16 12 7.5l3.4 8.5M9.8 13.2h4.4" />
    </>
  ),
  react: (
    <>
      <ellipse cx="12" cy="12" rx="10" ry="3.8" />
      <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
};

interface TechIconProps {
  name: TechIconName;
  className?: string;
}

function TechIcon({ name, className }: TechIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icons[name]}
    </svg>
  );
}

export default TechIcon;