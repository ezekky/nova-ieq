// src/components/Icons.tsx
import React from 'react';
import type { SymbolKey } from '../data/churchData';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Official 4 Foursquare Symbols crafted with crisp monoline geometry
 * matching the official Quadrangular Campo Largo emblem & facade.
 */
export function CrossSymbol({ size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3.2v17.6" />
      <path d="M6.4 8.6h11.2" />
    </svg>
  );
}

export function DoveSymbol({ size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4.2 6.2c2.1 2.2 4.8 2.5 7 3.8 0.3-1.8 1.5-3 3.3-3 1.5 0 2.7 0.9 3.2 2.1l2.2 0.8-1.7 1.1c0.5 3.8-1.6 6.8-5.4 7.1L11 20.3l-4.2-2 2.9-2.2C6.1 14.7 3.8 10.9 4.2 6.2Z" />
    </svg>
  );
}

export function ChaliceSymbol({ size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5.5 4.5h13c-0.4 4.7-4.3 7.1-4.7 10.1-0.2 1.7 0.6 3.2 2.2 4.9H8c1.6-1.7 2.4-3.2 2.2-4.9-0.4-3-4.3-5.4-4.7-10.1Z" />
      <path d="M7.2 19.5h9.6" />
    </svg>
  );
}

export function CrownSymbol({ size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3.8 7.4 8.2 12.6 12 5.8l3.8 6.8 4.4-5.2-2.1 8.8H5.9L3.8 7.4Z" />
      <path d="M6.2 19.4h11.6" />
    </svg>
  );
}

export function FoursquareSymbolIcon({
  symbol,
  size = 24,
  ...props
}: IconProps & { symbol: SymbolKey }) {
  switch (symbol) {
    case 'cross':
      return <CrossSymbol size={size} {...props} />;
    case 'dove':
      return <DoveSymbol size={size} {...props} />;
    case 'chalice':
      return <ChaliceSymbol size={size} {...props} />;
    case 'crown':
      return <CrownSymbol size={size} {...props} />;
  }
}

/**
 * Official Horizontal Quadrangular Campo Largo Lockup
 * Uses the official transparent horizontal brand mark provided by the church.
 */
export function QuadrangularLogo({
  className = '',
  compact = false,
  variant = 'light',
}: {
  className?: string;
  compact?: boolean;
  variant?: 'light' | 'dark';
}) {
  const src =
    variant === 'dark'
      ? '/images/logo-longa-escura.webp'
      : '/images/logo-longa-clara.webp';

  return (
    <span className={`ieq-logo ${compact ? 'ieq-logo--compact' : ''} ${className}`}>
      <img
        src={src}
        alt="Quadrangular Campo Largo"
        width={960}
        height={122}
        className="ieq-logo__img"
        decoding="async"
      />
    </span>
  );
}

/**
 * Large architectural 4-quadrant watermark used in "Um lugar para pertencer" and Footer.
 */
export function QuadrangularWatermark({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 160 160"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <line x1="80" y1="8" x2="80" y2="152" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="8" y1="80" x2="152" y2="80" strokeWidth="4.5" strokeLinecap="round" />
      {/* Cross */}
      <path d="M42 18v48M24 33.5h36" strokeWidth="5" strokeLinecap="round" />
      {/* Dove */}
      <path
        d="M96 24c5.5 5.6 12.4 6.4 18 9.8 0.8-4.6 3.9-7.8 8.5-7.8 3.8 0 7 2.3 8.3 5.5l5.6 2-4.3 2.8c1.3 9.7-4.1 17.5-13.9 18.2l-4.6 5.6-10.8-5.1 7.4-5.6C101 45.8 95 36 96 24Z"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Chalice */}
      <path
        d="M24 96h36c-1.1 12.4-11.4 18.7-12.5 26.6-0.5 4.5 1.6 8.4 5.8 12.9H30.7c4.2-4.5 6.3-8.4 5.8-12.9C35.4 114.7 25.1 108.4 24 96Z"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crown */}
      <path
        d="M95 103l11.2 13.3 9.8-17.4 9.8 17.4L137 103l-5.4 22.6h-31.2L95 103Z"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="101" y1="134.5" x2="131" y2="134.5" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

/* Minimalist UI Icons */
export function ArrowRightIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function CalendarIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
      <path d="M16 2.8v3.4M8 2.8v3.4M3 9.5h18" />
    </svg>
  );
}

export function ClockIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.2V12l3.2 2" />
    </svg>
  );
}

export function PrayingHandsIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M11.4 3.6c-0.7 0-1.2 0.6-1.4 1.4L8 13.4l-2.3 2.5a2 2 0 0 0 0.2 2.9l2.4 1.8c0.6 0.4 1.4 0.3 1.9-0.3l1.8-2.3V4.8c0-0.7-0.3-1.2-0.6-1.2Z" />
      <path d="M12.6 3.6c0.7 0 1.2 0.6 1.4 1.4L16 13.4l2.3 2.5a2 2 0 0 1-0.2 2.9l-2.4 1.8c-0.6 0.4-1.4 0.3-1.9-0.3L12 18V4.8c0-0.7 0.3-1.2 0.6-1.2Z" />
    </svg>
  );
}

export function MapPinIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="2.8" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3 21l1.6-4.9A9 9 0 1 1 8.9 19.6L3 21Z" />
      <path d="M9.4 8.7c0.2-0.4 0.4-0.4 0.7-0.4h0.5c0.2 0 0.4 0.1 0.5 0.4l0.7 1.6c0.1 0.2 0.1 0.4 0 0.6l-0.5 0.6c-0.1 0.2-0.2 0.3 0 0.6 0.4 0.7 1.1 1.4 2 1.8 0.3 0.1 0.4 0.1 0.6-0.1l0.6-0.7c0.2-0.2 0.4-0.2 0.6-0.1l1.5 0.7c0.3 0.1 0.4 0.3 0.4 0.5 0 0.7-0.5 1.4-1.2 1.7-0.7 0.3-1.6 0.3-2.9-0.2-2.2-0.9-3.9-2.8-4.5-4.4-0.4-1-0.3-1.9 0-2.6Z" />
    </svg>
  );
}

export function MailIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3 7 8 5.4a1.8 1.8 0 0 0 2 0L21 7" />
    </svg>
  );
}

export function InstagramIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M18 2.5h-3a4.8 4.8 0 0 0-4.8 4.8v2.9H7.5v3.8h2.7v7.5h4v-7.5h2.9l0.8-3.8h-3.7V7.6c0-0.7 0.5-1.3 1.3-1.3H18V2.5Z" />
    </svg>
  );
}

export function YoutubeIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="m10 9 5.5 3-5.5 3V9Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function CloseIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function MenuIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 7h16M4 12h16M4 17h11" />
    </svg>
  );
}

export function CheckIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function CopyIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="9" y="9" width="12" height="12" rx="2.2" />
      <path d="M5 15H4.2A2.2 2.2 0 0 1 2 12.8V4.2A2.2 2.2 0 0 1 4.2 2h8.6A2.2 2.2 0 0 1 15 4.2V5" />
    </svg>
  );
}

export function ShieldLockIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2.5 4.5 5.8v5.7c0 5.1 3.2 9.4 7.5 10.8 4.3-1.4 7.5-5.7 7.5-10.8V5.8L12 2.5Z" />
      <rect x="9.5" y="11" width="5" height="4.2" rx="1" />
      <path d="M10.5 11V9.6a1.5 1.5 0 0 1 3 0V11" />
    </svg>
  );
}

export function PixDiamondIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m12 2.8 9.2 9.2-9.2 9.2L2.8 12 12 2.8Z" />
      <path d="m8.2 8.2 7.6 7.6M15.8 8.2l-7.6 7.6" />
    </svg>
  );
}

export function HeartIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M19.5 12.6 12 20.2l-7.5-7.6a5 5 0 0 1 7.1-7.1l.4.4.4-.4a5 5 0 0 1 7.1 7.1Z" />
    </svg>
  );
}

export function UsersIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M16 20.5v-1.8a3.8 3.8 0 0 0-3.8-3.8H6.8A3.8 3.8 0 0 0 3 18.7v1.8" />
      <circle cx="9.5" cy="7.5" r="3.6" />
      <path d="M21 20.5v-1.8a3.8 3.8 0 0 0-2.8-3.67" />
      <path d="M15.5 4.1a3.6 3.6 0 0 1 0 6.8" />
    </svg>
  );
}

export function CompassIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9.2" />
      <polygon points="15.8 8.2 13.8 13.8 8.2 15.8 10.2 10.2 15.8 8.2" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ArrowUpIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  );
}

export function SparkStarIcon({ size = 14, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z" />
    </svg>
  );
}

export function ShareIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
    </svg>
  );
}

export function GlobeIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9.2" />
      <path d="M3 12h18" />
      <path d="M12 2.8a14.2 14.2 0 0 1 3.8 9.2 14.2 14.2 0 0 1-3.8 9.2 14.2 14.2 0 0 1-3.8-9.2A14.2 14.2 0 0 1 12 2.8Z" />
    </svg>
  );
}
