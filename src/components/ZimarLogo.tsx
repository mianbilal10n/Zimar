import React from 'react';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';

interface ZimarLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ZimarLogo: React.FC<ZimarLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  size = 'md',
  className = '',
}) => {
  const textColor = variant === 'light' ? 'text-[#FAF8F3]' : 'text-[#0A0A0A]';
  const taglineColor = variant === 'light' ? 'text-[#D4B45C]' : 'text-[#6B6B6B]';

  const emblemSize = size === 'lg' ? 38 : size === 'sm' ? 24 : 28;
  const wordmarkClass =
    size === 'lg'
      ? 'text-3xl sm:text-4xl tracking-[0.28em]'
      : size === 'sm'
        ? 'text-lg tracking-[0.24em]'
        : 'text-xl sm:text-2xl tracking-[0.26em]';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`} dir="ltr">
      {/* Minimal bespoke architectural arch & floral diamond emblem */}
      <svg
        width={emblemSize}
        height={emblemSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer fine hairline diamond */}
        <path
          d="M18 2L34 18L18 34L2 18L18 2Z"
          stroke="#B8963E"
          strokeWidth="1"
        />
        {/* Inner architectural arch */}
        <path
          d="M12.5 24.5V16.5C12.5 13.4624 14.9624 11 18 11C21.0376 11 23.5 13.4624 23.5 16.5V24.5"
          stroke="#B8963E"
          strokeWidth="1.15"
        />
        {/* Subtle stylized Z motif + center gold jewel */}
        <path
          d="M14.75 16.5H21.25L14.75 22.5H21.25"
          stroke={variant === 'light' ? '#D4B45C' : '#0A0A0A'}
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="7" r="1.1" fill="#B8963E" />
      </svg>

      <span className="inline-flex flex-col">
        <span className="inline-flex items-center gap-2.5">
          <span
            className={`font-display font-semibold uppercase leading-none whitespace-nowrap ${wordmarkClass} ${textColor}`}
          >
            {BUSINESS_CONFIG.businessName}
          </span>
        </span>
        {showTagline && (
          <span className="mt-1.5 flex items-center gap-2">
            <span className="h-px w-4 bg-[#B8963E]/60" aria-hidden="true" />
            <span
              className={`font-sans-body text-[10px] tracking-[0.26em] uppercase whitespace-nowrap ${taglineColor}`}
            >
              {BUSINESS_CONFIG.tagline}
            </span>
          </span>
        )}
      </span>
    </span>
  );
};
