import React from 'react';

interface LogoMarkProps {
  className?: string;
}

export const LogoMark: React.FC<LogoMarkProps> = ({
  className = 'w-9 h-9 sm:w-10 sm:h-10',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <rect x="8" y="8" width="14" height="48" rx="3" fill="currentColor" />
    <rect x="25" y="8" width="16" height="13" rx="3" fill="currentColor" />
    <rect x="25" y="43" width="16" height="13" rx="3" fill="currentColor" />
    <rect x="44" y="24" width="12" height="16" rx="3" fill="currentColor" />
    <rect x="44" y="43" width="12" height="13" rx="3" fill="currentColor" />
    <rect x="44" y="8" width="12" height="13" rx="3" fill="#D90429" />
  </svg>
);
