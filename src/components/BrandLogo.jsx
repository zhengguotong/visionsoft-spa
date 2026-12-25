import React, { useId } from 'react';

export const BrandMark = ({ size = 34, className = '' }) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
        <linearGradient id={`${uid}-left`} x1="13" y1="18" x2="32" y2="49" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-right`} x1="51" y1="18" x2="32" y2="49" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id={`${uid}-node`} x1="28" y1="17" x2="36" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id={`${uid}-border`} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="15"
        fill={`url(#${uid}-bg)`}
        stroke={`url(#${uid}-border)`}
        strokeWidth="1.5"
      />
      <path d="M13 18 H22.5 L32 33.5 V49 L13 18 Z" fill={`url(#${uid}-left)`} />
      <path d="M51 18 H41.5 L32 33.5 V49 L51 18 Z" fill={`url(#${uid}-right)`} />
      <path d="M32 16.5 L36.2 21.5 L32 26.5 L27.8 21.5 Z" fill={`url(#${uid}-node)`} />
    </svg>
  );
};

const BrandLogo = ({ variant = 'light', size = 'md' }) => {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 40 : 34;

  return (
    <span className={`brand-logo brand-logo--${variant} brand-logo--${size}`}>
      <BrandMark size={iconSize} className="brand-mark" />
      <span className="brand-wordmark">
        <span className="brand-wordmark-primary">Vision</span>
        <span className="brand-wordmark-accent">Soft</span>
      </span>
    </span>
  );
};

export default BrandLogo;
