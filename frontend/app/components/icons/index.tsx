import React from "react";

interface IconProps {
  className?: string;
  size?: number;
}

// Dashboard & Navigation Icons
export const LayoutDashboard: React.FC<IconProps> = ({
  className,
  size = 24,
}) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="2"
      y="2"
      width="20"
      height="20"
      rx="3"
      fill="currentColor"
      opacity="0.8"
    />
    <rect
      x="26"
      y="2"
      width="20"
      height="9"
      rx="3"
      fill="currentColor"
      opacity="0.8"
    />
    <rect
      x="26"
      y="15"
      width="20"
      height="7"
      rx="3"
      fill="currentColor"
      opacity="0.8"
    />
    <rect
      x="2"
      y="26"
      width="20"
      height="20"
      rx="3"
      fill="currentColor"
      opacity="0.8"
    />
    <rect
      x="26"
      y="26"
      width="20"
      height="20"
      rx="3"
      fill="currentColor"
      opacity="0.8"
    />
  </svg>
);

export const BookOpen: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M25 8C19 8 14 10 10 14v28c4-3 9-5 15-5s11 2 15 5V14c-4-4-9-6-15-6z"
      fill="currentColor"
      opacity="0.8"
    />
    <path
      d="M25 8v29m-15-23v28m30-28v28"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

export const Users: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle cx="18" cy="15" r="8" fill="currentColor" opacity="0.8" />
    <circle cx="32" cy="15" r="8" fill="currentColor" opacity="0.8" />
    <path
      d="M2 42c0-8 7-15 16-15s16 7 16 15"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M32 42c0-8 7-15 16-15"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const User: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle cx="25" cy="15" r="10" fill="currentColor" opacity="0.8" />
    <path
      d="M5 42c0-10 9-18 20-18s20 8 20 18"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const BarChart3: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="6"
      y="20"
      width="8"
      height="25"
      rx="2"
      fill="currentColor"
      opacity="0.8"
    />
    <rect
      x="18"
      y="10"
      width="8"
      height="35"
      rx="2"
      fill="currentColor"
      opacity="0.8"
    />
    <rect
      x="30"
      y="25"
      width="8"
      height="20"
      rx="2"
      fill="currentColor"
      opacity="0.8"
    />
    <rect
      x="42"
      y="15"
      width="8"
      height="30"
      rx="2"
      fill="currentColor"
      opacity="0.8"
    />
  </svg>
);

export const Settings: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle
      cx="25"
      cy="25"
      r="8"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
    />
    <path
      d="M21 2l8 0 2 6 5 2 5-3 6 6-3 5 2 5 6 2 0 8-6 2-2 5 3 5-6 6-5-3-5 2-2 6-8 0-2-6-5-2-5 3-6-6 3-5-2-5-6-2 0-8 6-2 2-5-3-5 6-6 5 3 5-2 2-6z"
      fill="currentColor"
      opacity="0.8"
    />
  </svg>
);

export const ShoppingCart: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M5 5h7l3 15h25l4-10H15"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <circle cx="20" cy="40" r="3" fill="currentColor" />
    <circle cx="35" cy="40" r="3" fill="currentColor" />
    <rect
      x="15"
      y="10"
      width="25"
      height="15"
      rx="2"
      fill="currentColor"
      opacity="0.8"
    />
  </svg>
);

export const FileText: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M12 5h20l8 8v32a3 3 0 01-3 3H12a3 3 0 01-3-3V8a3 3 0 013-3z"
      fill="currentColor"
      opacity="0.8"
    />
    <path d="M32 5v8h8" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M18 20h14m-14 5h14m-14 5h8" stroke="white" strokeWidth="2" />
  </svg>
);

// Action Icons
export const Plus: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle cx="25" cy="25" r="20" fill="currentColor" opacity="0.8" />
    <path d="M25 15v20m-10-10h20" stroke="white" strokeWidth="3" />
  </svg>
);

export const Edit: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path d="M35 5l10 10L20 40H10V30L35 5z" fill="currentColor" opacity="0.8" />
    <path d="M30 10l10 10" stroke="white" strokeWidth="2" />
  </svg>
);

export const Search: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle
      cx="22"
      cy="22"
      r="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
    />
    <path d="M32 32l10 10" stroke="currentColor" strokeWidth="3" />
  </svg>
);

export const Filter: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M5 10h40l-15 15v18l-10-5V25L5 10z"
      fill="currentColor"
      opacity="0.8"
    />
  </svg>
);

export const MoreHorizontal: React.FC<IconProps> = ({
  className,
  size = 24,
}) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle cx="12" cy="25" r="3" fill="currentColor" />
    <circle cx="25" cy="25" r="3" fill="currentColor" />
    <circle cx="38" cy="25" r="3" fill="currentColor" />
  </svg>
);

export const Trash2: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M5 12h40l-3 30a3 3 0 01-3 3H11a3 3 0 01-3-3L5 12z"
      fill="currentColor"
      opacity="0.8"
    />
    <path
      d="M18 5h14a2 2 0 012 2v5H16V7a2 2 0 012-2z"
      fill="currentColor"
      opacity="0.8"
    />
    <path d="M20 20v15m5-15v15m5-15v15" stroke="white" strokeWidth="2" />
  </svg>
);

export const Eye: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M2 25s8-15 23-15 23 15 23 15-8 15-23 15S2 25 2 25z"
      fill="currentColor"
      opacity="0.8"
    />
    <circle cx="25" cy="25" r="8" fill="white" />
    <circle cx="25" cy="25" r="4" fill="currentColor" />
  </svg>
);

export const Star: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M25 5l6 12h12l-10 8 4 12-12-8-12 8 4-12-10-8h12z"
      fill="currentColor"
      opacity="0.8"
    />
  </svg>
);

// Trend Icons
export const TrendingUp: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M5 35l10-10 8 8 15-15"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path d="M33 8h12v12" stroke="currentColor" strokeWidth="3" fill="none" />
  </svg>
);

export const TrendingDown: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M5 15l10 10 8-8 15 15"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path d="M33 42h12V30" stroke="currentColor" strokeWidth="3" fill="none" />
  </svg>
);

export const DollarSign: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path d="M25 5v40" stroke="currentColor" strokeWidth="3" />
    <path
      d="M15 15c3-5 12-5 15 0s-3 10-15 10c12 0 18 5 15 10s-12 5-15 0"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

// Navigation Icons
export const ArrowLeft: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M35 8l-18 17 18 17"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const ArrowRight: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M15 8l18 17-18 17"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const ChevronDown: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M12 18l13 13 13-13"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const ChevronUp: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M12 32l13-13 13 13"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const ChevronRight: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M18 12l13 13-13 13"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

// UI Icons
export const Menu: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path d="M8 12h34M8 25h34M8 38h34" stroke="currentColor" strokeWidth="3" />
  </svg>
);

export const X: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path d="M12 12l26 26m0-26L12 38" stroke="currentColor" strokeWidth="3" />
  </svg>
);

export const Check: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M8 25l10 10L42 11"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const Circle: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle
      cx="25"
      cy="25"
      r="20"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

// File & Upload Icons
export const Upload: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path d="M25 5v30" stroke="currentColor" strokeWidth="3" />
    <path
      d="M15 15l10-10 10 10"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path d="M8 40h34" stroke="currentColor" strokeWidth="3" />
  </svg>
);

export const File: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M12 5h20l8 8v32a3 3 0 01-3 3H12a3 3 0 01-3-3V8a3 3 0 013-3z"
      fill="currentColor"
      opacity="0.8"
    />
    <path d="M32 5v8h8" stroke="currentColor" strokeWidth="2" fill="none" />
  </svg>
);

export const Image: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="5"
      y="8"
      width="40"
      height="34"
      rx="3"
      fill="currentColor"
      opacity="0.8"
    />
    <circle cx="18" cy="20" r="4" fill="white" />
    <path d="M5 32l10-10 8 8 12-12 10 8v16H5z" fill="white" opacity="0.8" />
  </svg>
);

export const Video: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="5"
      y="12"
      width="30"
      height="26"
      rx="3"
      fill="currentColor"
      opacity="0.8"
    />
    <path d="M35 20l10-5v20l-10-5z" fill="currentColor" opacity="0.8" />
    <path d="M18 20l8 5-8 5z" fill="white" />
  </svg>
);

// System Icons
export const Bell: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M25 5a10 10 0 0110 10v10c0 5 3 8 3 8H12s3-3 3-8V15a10 10 0 0110-10z"
      fill="currentColor"
      opacity="0.8"
    />
    <path
      d="M20 38c0 3 2 5 5 5s5-2 5-5"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

export const Moon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M25 5C15 8 8 17 8 28c0 11 7 20 17 23 8-3 15-12 15-23 0-11-7-20-15-23z"
      fill="currentColor"
      opacity="0.8"
    />
  </svg>
);

export const Sun: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle cx="25" cy="25" r="12" fill="currentColor" opacity="0.8" />
    <path
      d="M25 5v8m0 24v8m20-20h-8M13 25H5m32-13l-6 6M19 31l-6 6m26 0l-6-6M19 19l-6-6"
      stroke="currentColor"
      strokeWidth="3"
    />
  </svg>
);

export const Calendar: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="8"
      y="10"
      width="34"
      height="32"
      rx="3"
      fill="currentColor"
      opacity="0.8"
    />
    <path d="M8 20h34M18 5v10M32 5v10" stroke="white" strokeWidth="2" />
  </svg>
);

export const Download: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path d="M25 5v30" stroke="currentColor" strokeWidth="3" />
    <path
      d="M15 25l10 10 10-10"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path d="M8 40h34" stroke="currentColor" strokeWidth="3" />
  </svg>
);

// Additional Icons
export const Tag: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M5 25L25 5h18v18L25 41l-20-16z"
      fill="currentColor"
      opacity="0.8"
    />
    <circle cx="35" cy="15" r="3" fill="white" />
  </svg>
);

export const Languages: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle
      cx="25"
      cy="25"
      r="20"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M5 25h40M25 5c-8 0-15 9-15 20s7 20 15 20M25 5c8 0 15 9 15 20s-7 20-15 20"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

export const CheckCircle: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle cx="25" cy="25" r="20" fill="currentColor" opacity="0.8" />
    <path d="M15 25l7 7 13-14" stroke="white" strokeWidth="3" fill="none" />
  </svg>
);

export const UserCheck: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle cx="20" cy="15" r="8" fill="currentColor" opacity="0.8" />
    <path
      d="M5 42c0-8 7-15 15-15s15 7 15 15"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M35 20l5 5 10-10"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const UserX: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle cx="20" cy="15" r="8" fill="currentColor" opacity="0.8" />
    <path
      d="M5 42c0-8 7-15 15-15s15 7 15 15"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path d="M35 15l10 10m0-10l-10 10" stroke="currentColor" strokeWidth="3" />
  </svg>
);

export const Shield: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M25 5L15 10v15c0 10 10 20 10 20s10-10 10-20V10L25 5z"
      fill="currentColor"
      opacity="0.8"
    />
    <path d="M20 23l3 3 7-7" stroke="white" strokeWidth="2" fill="none" />
  </svg>
);

export const Mail: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="5"
      y="12"
      width="40"
      height="26"
      rx="3"
      fill="currentColor"
      opacity="0.8"
    />
    <path d="M5 15l20 13 20-13" stroke="white" strokeWidth="2" fill="none" />
  </svg>
);

export const Save: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="8"
      y="5"
      width="34"
      height="40"
      rx="3"
      fill="currentColor"
      opacity="0.8"
    />
    <rect x="32" y="5" width="10" height="15" fill="white" />
    <rect x="15" y="25" width="20" height="15" fill="white" />
  </svg>
);

export const Minus: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path d="M10 25h30" stroke="currentColor" strokeWidth="3" />
  </svg>
);

export const LogOut: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M20 8h-8a3 3 0 00-3 3v28a3 3 0 003 3h8"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M30 17l10 8-10 8"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path d="M25 25h15" stroke="currentColor" strokeWidth="3" />
  </svg>
);

export const Activity: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M5 25h8l5-15 10 30 5-15h12"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const Clock: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle
      cx="25"
      cy="25"
      r="20"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M25 10v15l10 8"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const Target: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle
      cx="25"
      cy="25"
      r="20"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <circle
      cx="25"
      cy="25"
      r="12"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <circle cx="25" cy="25" r="4" fill="currentColor" />
  </svg>
);

export const CheckSquare: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="8"
      y="8"
      width="34"
      height="34"
      rx="3"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M16 25l6 6 12-12"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const RefreshCw: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M8 25c0-9 7-16 16-16s16 7 16 16"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M35 15l5-5 5 5"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M42 25c0 9-7 16-16 16s-16-7-16-16"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M15 35l-5 5-5-5"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const Package: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M10 15L25 8l15 7v22L25 44 10 37V15z"
      fill="currentColor"
      opacity="0.8"
    />
    <path
      d="M10 15l15 7 15-7M25 22v22"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

export const XCircle: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle cx="25" cy="25" r="20" fill="currentColor" opacity="0.8" />
    <path d="M18 18l14 14m0-14l-14 14" stroke="white" strokeWidth="3" />
  </svg>
);

export const AlertCircle: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle cx="25" cy="25" r="20" fill="currentColor" opacity="0.8" />
    <path d="M25 15v12" stroke="white" strokeWidth="3" />
    <circle cx="25" cy="32" r="2" fill="white" />
  </svg>
);

export const RotateCcw: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M42 25c0-9-7-16-16-16s-16 7-16 16"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M15 15l-5-5-5 5"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M8 25c0 9 7 16 16 16s16-7 16-16"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M35 35l5 5 5-5"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const CreditCard: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="5"
      y="12"
      width="40"
      height="26"
      rx="4"
      fill="currentColor"
      opacity="0.8"
    />
    <rect x="5" y="18" width="40" height="4" fill="white" />
    <rect x="8" y="28" width="10" height="3" rx="1" fill="white" />
    <rect x="20" y="28" width="8" height="3" rx="1" fill="white" />
  </svg>
);

export const Banknote: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="5"
      y="15"
      width="40"
      height="20"
      rx="3"
      fill="currentColor"
      opacity="0.8"
    />
    <circle cx="25" cy="25" r="5" fill="white" />
    <rect x="8" y="18" width="6" height="14" rx="2" fill="white" />
    <rect x="36" y="18" width="6" height="14" rx="2" fill="white" />
  </svg>
);

export const Smartphone: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="15"
      y="5"
      width="20"
      height="40"
      rx="4"
      fill="currentColor"
      opacity="0.8"
    />
    <rect x="18" y="10" width="14" height="25" rx="2" fill="white" />
    <circle cx="25" cy="40" r="2" fill="white" />
  </svg>
);

export const Building2: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="12"
      y="10"
      width="26"
      height="35"
      rx="2"
      fill="currentColor"
      opacity="0.8"
    />
    <rect
      x="5"
      y="25"
      width="12"
      height="20"
      rx="2"
      fill="currentColor"
      opacity="0.8"
    />
    <rect
      x="33"
      y="20"
      width="12"
      height="25"
      rx="2"
      fill="currentColor"
      opacity="0.8"
    />
    <rect x="17" y="15" width="3" height="3" rx="1" fill="white" />
    <rect x="25" y="15" width="3" height="3" rx="1" fill="white" />
    <rect x="17" y="22" width="3" height="3" rx="1" fill="white" />
    <rect x="25" y="22" width="3" height="3" rx="1" fill="white" />
  </svg>
);

export const HardDrive: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="5"
      y="18"
      width="40"
      height="18"
      rx="3"
      fill="currentColor"
      opacity="0.8"
    />
    <path d="M5 25h40" stroke="white" strokeWidth="2" />
    <circle cx="35" cy="30" r="2" fill="white" />
    <circle cx="41" cy="30" r="2" fill="white" />
    <rect x="8" y="21" width="6" height="2" rx="1" fill="white" />
  </svg>
);

export const Globe: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle
      cx="25"
      cy="25"
      r="20"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M5 25h40M25 5c-8 0-15 9-15 20s7 20 15 20M25 5c8 0 15 9 15 20s-7 20-15 20"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

export const Palette: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M25 5C15 5 7 13 7 23c0 8 5 13 11 13 2 0 4-1 5-3h12c5 0 9-4 9-9 0-11-8-19-19-19z"
      fill="currentColor"
      opacity="0.8"
    />
    <circle cx="18" cy="18" r="2" fill="white" />
    <circle cx="32" cy="18" r="2" fill="white" />
    <circle cx="25" cy="15" r="2" fill="white" />
    <circle cx="35" cy="25" r="2" fill="white" />
  </svg>
);

export const Code: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M18 15l-8 10 8 10"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M32 15l8 10-8 10"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path d="M28 10l-6 30" stroke="currentColor" strokeWidth="2" fill="none" />
  </svg>
);

export const EyeOff: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M2 25s8-15 23-15c6 0 11 2 15 6"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <path
      d="M33 31c-2 3-5 4-8 4-15 0-23-15-23-15"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <circle
      cx="25"
      cy="25"
      r="6"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <path d="M10 10l30 30" stroke="currentColor" strokeWidth="3" />
  </svg>
);

export const ExternalLink: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path d="M28 8h14v14" stroke="currentColor" strokeWidth="3" fill="none" />
    <path d="M42 8L25 25" stroke="currentColor" strokeWidth="3" />
    <path
      d="M35 15v20a3 3 0 01-3 3H12a3 3 0 01-3-3V15a3 3 0 013-3h20"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

export const AlertTriangle: React.FC<IconProps> = ({
  className,
  size = 24,
}) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path d="M22 5l20 35H2L22 5z" fill="currentColor" opacity="0.8" />
    <path d="M22 18v10" stroke="white" strokeWidth="3" />
    <circle cx="22" cy="32" r="2" fill="white" />
  </svg>
);

export const Info: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle cx="25" cy="25" r="20" fill="currentColor" opacity="0.8" />
    <circle cx="25" cy="18" r="2" fill="white" />
    <path d="M25 25v10" stroke="white" strokeWidth="3" />
  </svg>
);

// Type for LucideIcon compatibility
export const Lock: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <rect
      x="10"
      y="22"
      width="30"
      height="20"
      rx="4"
      fill="currentColor"
      opacity="0.8"
    />
    <path
      d="M17 22V15a8 8 0 1116 0v7"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <circle cx="25" cy="32" r="3" fill="white" />
  </svg>
);

export const Bitcoin: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <circle cx="25" cy="25" r="20" fill="currentColor" opacity="0.8" />
    <path d="M18 12v26m8-26v26" stroke="white" strokeWidth="2" />
    <path
      d="M15 16h12c3 0 5 2 5 5s-2 5-5 5H15m0 0h13c3 0 5 2 5 5s-2 5-5 5H15"
      stroke="white"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

export const Brain: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" className={className}>
    <path
      d="M25 8c-8 0-15 6-15 14 0 2 0 4 1 6-3 2-5 5-5 9 0 6 5 11 11 11h16c6 0 11-5 11-11 0-4-2-7-5-9 1-2 1-4 1-6 0-8-7-14-15-14z"
      fill="currentColor"
      opacity="0.8"
    />
    <path
      d="M15 22c2-1 4-2 7-2s5 1 7 2m-14 8c2-1 4-2 7-2s5 1 7 2"
      stroke="white"
      strokeWidth="2"
      fill="none"
    />
    <circle cx="20" cy="25" r="2" fill="white" />
    <circle cx="30" cy="25" r="2" fill="white" />
  </svg>
);

export type LucideIcon = React.FC<IconProps>;
