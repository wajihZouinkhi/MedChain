/**
 * HealthLedger Color System
 * Semantic color names for consistent usage across the application
 */

export const COLORS = {
  // Brand Colors
  brand: {
    primary: 'hsl(var(--primary))',
    primaryLight: 'hsl(var(--primary-light))',
    primaryDark: 'hsl(var(--primary-dark))',
    secondary: 'hsl(var(--secondary))',
    secondaryLight: 'hsl(var(--secondary-light))',
    secondaryDark: 'hsl(var(--secondary-dark))',
    accent: 'hsl(var(--accent))',
    accentLight: 'hsl(var(--accent-light))',
    accentDark: 'hsl(var(--accent-dark))',
  },
  
  // UI Colors
  ui: {
    background: 'hsl(var(--background))',
    foreground: 'hsl(var(--foreground))',
    card: 'hsl(var(--card))',
    cardForeground: 'hsl(var(--card-foreground))',
    popover: 'hsl(var(--popover))',
    popoverForeground: 'hsl(var(--popover-foreground))',
    muted: 'hsl(var(--muted))',
    mutedForeground: 'hsl(var(--muted-foreground))',
    border: 'hsl(var(--border))',
    input: 'hsl(var(--input))',
    ring: 'hsl(var(--ring))',
  },
  
  // Status Colors
  status: {
    success: 'hsl(var(--secondary))',
    warning: 'hsl(var(--accent))',
    error: 'hsl(var(--destructive))',
    info: 'hsl(var(--primary))',
  },
  
  // Chart Colors
  chart: {
    1: 'hsl(var(--chart-1))',
    2: 'hsl(var(--chart-2))',
    3: 'hsl(var(--chart-3))',
    4: 'hsl(var(--chart-4))',
    5: 'hsl(var(--chart-5))',
  },
} as const;

export type ColorKey = keyof typeof COLORS;
export type BrandColorKey = keyof typeof COLORS.brand;
export type UIColorKey = keyof typeof COLORS.ui;
export type StatusColorKey = keyof typeof COLORS.status;
export type ChartColorKey = keyof typeof COLORS.chart;
