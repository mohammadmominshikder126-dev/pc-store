import { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Chamfered architectural prism mark for Kestrel Computing
 */
export function KestrelBrandMark({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M4 5.5L8.5 3H20L15.5 10.5L20 21H8.5L4 18.5V5.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9.5 3V21" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9.5 12L15.5 10.5" stroke="#3B82F6" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Precision workstation tower chassis icon
 */
export function TowerChassisIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="6" y="2.5" width="12" height="19" rx="1.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 6.5H15M9 9.5H15M9 12.5H15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="12" cy="17.5" r="1.25" fill="#3B82F6" />
    </svg>
  );
}

/**
 * Anodized compact SFF cube icon
 */
export function CompactCubeIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 12L20 7.5M12 12L4 7.5M12 12V21" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="16" cy="14" r="1.1" fill="#3B82F6" />
    </svg>
  );
}

/**
 * 4U Rackmount studio node icon
 */
export function RackNodeIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="2.5" y="4.5" width="19" height="6" rx="1.25" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2.5" y="13.5" width="19" height="6" rx="1.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 7.5H11M6 16.5H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="15.5" y="6.5" width="3" height="2" rx="0.5" fill="#3B82F6" />
      <rect x="15.5" y="15.5" width="3" height="2" rx="0.5" fill="#3B82F6" />
    </svg>
  );
}

/**
 * Precision curved reference display icon
 */
export function CurvedDisplayIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M3 6C7.5 7.4 16.5 7.4 21 6V15.5C16.5 14.3 7.5 14.3 3 15.5V6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 14.6V19M8.5 19.5H15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Thermal burn-in & acoustic tuning chamber icon
 */
export function ThermalChamberIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 6.5V12L15.8 14.2"
        stroke="#3B82F6"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M6.2 17.8L8 16M17.8 6.2L16 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * US Flagship Floor Grid icon
 */
export function ShowroomFloorIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M3.5 9.5L12 4L20.5 9.5V19.5H3.5V9.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M9 19.5V13.5H15V19.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="12" cy="9.25" r="1.25" fill="#3B82F6" />
    </svg>
  );
}

/**
 * Local 2-Hour Pickup / Dispatch icon
 */
export function DispatchBoxIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M4 7.5L12 3.5L20 7.5V16.5L12 20.5L4 16.5V7.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8.5 5.5L16.5 9.5M4 7.5L12 11.5L20 7.5M12 11.5V20.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/**
 * On-site hardware warranty shield icon
 */
export function PrecisionShieldIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M12 3L19.5 6V11.5C19.5 16.2 16.3 19.7 12 21C7.7 19.7 4.5 16.2 4.5 11.5V6L12 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9 12.2L11.2 14.4L15.4 9.8"
        stroke="#3B82F6"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Multi-core silicon processor die icon
 */
export function SiliconDieIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="6.5" y="6.5" width="11" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.75" stroke="#3B82F6" strokeWidth="1.4" />
      <path
        d="M9 3.5V6.5M15 3.5V6.5M9 17.5V20.5M15 17.5V20.5M3.5 9H6.5M3.5 15H6.5M17.5 9H20.5M17.5 15H20.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Dual-fan GPU compute module icon
 */
export function GpuModuleIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="2.5" y="6.5" width="19" height="11" rx="1.75" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8.5" cy="12" r="2.75" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="15.5" cy="12" r="2.75" stroke="#3B82F6" strokeWidth="1.4" />
      <path d="M5 17.5V19.5M10 17.5V19.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Custom showroom bag geometric icon
 */
export function ShowroomBagIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M5 8.5H19L18 20H6L5 8.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 8.5V6.5C8.5 4.6 10 3.2 12 3.2C14 3.2 15.5 4.6 15.5 6.5V8.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
