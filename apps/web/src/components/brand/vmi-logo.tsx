import React from 'react';
import { cn } from '@/lib/utils';

export function VmiLogo({
  tone = 'dark',
  className,
}: {
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const fill = tone === 'light' ? '#FFFFFF' : '#00283C';

  return (
    <svg
      width="168"
      height="48"
      viewBox="0 0 168 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('select-none', className)}
      aria-hidden="true"
    >
      {/* Subtle architectural balance ticks */}
      <line
        x1="54"
        y1="16.5"
        x2="66"
        y2="16.5"
        stroke={fill}
        strokeWidth="0.9"
        opacity="0.35"
        className="transition-colors duration-300"
      />
      <line
        x1="102"
        y1="16.5"
        x2="114"
        y2="16.5"
        stroke={fill}
        strokeWidth="0.9"
        opacity="0.35"
        className="transition-colors duration-300"
      />

      {/* Sculpted Botanical Elixir Droplet */}
      <path
        d="M84 3.5C84 3.5 75.5 11.6 75.5 16.6C75.5 21.1 79.3 24.5 84 24.5C88.7 24.5 92.5 21.1 92.5 16.6C92.5 11.6 84 3.5 84 3.5Z"
        stroke={fill}
        strokeWidth="1.25"
        strokeLinejoin="round"
        className="transition-colors duration-300"
      />

      {/* Inner Cellular V-Facet & Core Point */}
      <path
        d="M79.6 13.8L84 20.6L88.4 13.8"
        stroke={fill}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-colors duration-300"
      />
      <circle
        cx="84"
        cy="12.2"
        r="1.15"
        fill={fill}
        className="transition-colors duration-300"
      />

      {/* Serif Architectural Wordmark */}
      <text
        x="84"
        y="42.5"
        dx="4"
        textAnchor="middle"
        fill={fill}
        fontFamily="var(--font-vmi-serif), Georgia, serif"
        fontSize="17"
        fontWeight="600"
        letterSpacing="8"
        className="transition-colors duration-300"
      >
        VMI
      </text>
    </svg>
  );
}