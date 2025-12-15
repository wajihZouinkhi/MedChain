/**
 * HealthLedger Theme Constants
 * Centralized theme configuration for the application
 */

export const THEME_COLORS = {
  light: {
    primary: '#0f766e', // teal-700
    primaryLight: '#14b8a6', // teal-500
    primaryDark: '#115e59', // teal-800
    secondary: '#059669', // emerald-600
    secondaryLight: '#10b981', // emerald-500
    secondaryDark: '#047857', // emerald-700
    accent: '#f59e0b', // amber-500
    accentLight: '#fbbf24', // amber-400
    accentDark: '#d97706', // amber-600
  },
  dark: {
    primary: '#06b6d4', // cyan-500 (better visibility in dark)
    primaryLight: '#22d3ee', // cyan-400
    primaryDark: '#0891b2', // cyan-600
    secondary: '#10b981', // emerald-500
    secondaryLight: '#34d399', // emerald-400
    secondaryDark: '#059669', // emerald-600
    accent: '#fbbf24', // amber-400
    accentLight: '#fcd34d', // amber-300
    accentDark: '#f59e0b', // amber-500
  },
} as const;

export const PATIENT_STATUS_COLORS = {
  stable: {
    bg: 'bg-green-100 dark:bg-green-900/30',
    text: 'text-green-600 dark:text-green-400',
    border: 'border-green-500',
    dot: 'bg-green-500',
  },
  monitoring: {
    bg: 'bg-yellow-100 dark:bg-yellow-900/30',
    text: 'text-yellow-600 dark:text-yellow-400',
    border: 'border-yellow-500',
    dot: 'bg-yellow-500',
  },
  critical: {
    bg: 'bg-red-100 dark:bg-red-900/30',
    text: 'text-red-600 dark:text-red-400',
    border: 'border-red-500',
    dot: 'bg-red-500',
  },
} as const;

export const TEMPERATURE_THRESHOLDS = {
  normal: 37.5,
  elevated: 38.0,
  high: 38.5,
} as const;

export const ANIMATION_DURATIONS = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;
