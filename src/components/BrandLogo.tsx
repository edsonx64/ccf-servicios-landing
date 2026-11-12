import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: number;
  variant?: 'crimson' | 'white' | 'dark' | 'teal';
  showText?: boolean;
  textClassName?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 40,
  variant = 'crimson',
  showText = false,
  textClassName = ''
}) => {
  // Color configuration
  const strokeColor =
    variant === 'crimson'
      ? '#E0445C'
      : variant === 'white'
      ? '#FFFFFF'
      : variant === 'teal'
      ? '#1FBBA3'
      : '#1F1F1F';

  const fillColor =
    variant === 'crimson'
      ? '#E0445C'
      : variant === 'white'
      ? '#FFFFFF'
      : variant === 'teal'
      ? '#1FBBA3'
      : '#1F1F1F';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Geometric Isotype matching Logo.png & slide badges */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 hover:scale-105"
        aria-label="Cochabamba College of Fashion Logo"
      >
        {/* Square outline */}
        <rect
          x="12"
          y="18"
          width="54"
          height="54"
          stroke={strokeColor}
          strokeWidth="7"
          strokeLinejoin="miter"
        />
        {/* Intersecting solid circular disc */}
        <circle
          cx="68"
          cy="48"
          r="24"
          fill={fillColor}
        />
      </svg>

      {showText && (
        <div className={`flex flex-col leading-none ${textClassName}`}>
          <span className="font-display tracking-widest text-lg sm:text-xl font-bold uppercase text-neutral-100">
            COCHABAMBA
          </span>
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#E0445C]">
            COLLEGE OF FASHION
          </span>
        </div>
      )}
    </div>
  );
};
