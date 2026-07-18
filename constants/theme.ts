export const COLORS = {
  bg: "#0F172A",
  bgLight: "#F4F6FB",
  surface: "#FFFFFF",
  surfaceAlt: "#EEF2FF",
  primary: "#4F46E5",
  primaryDark: "#3730A3",
  primarySoft: "#E0E7FF",
  accent: "#06B6D4",
  success: "#16A34A",
  successSoft: "#DCFCE7",
  warning: "#F59E0B",
  warningSoft: "#FEF3C7",
  danger: "#EF4444",
  dangerSoft: "#FEE2E2",
  text: "#0F172A",
  textMuted: "#64748B",
  textLight: "#94A3B8",
  border: "#E2E8F0",
  white: "#FFFFFF",
} as const;

export const PRIORITY_COLORS = {
  High: { bg: "#FEE2E2", text: "#DC2626" },
  Medium: { bg: "#FEF3C7", text: "#D97706" },
  Low: { bg: "#DCFCE7", text: "#16A34A" },
} as const;

export const RADIUS = {
  sm: 10,
  md: 16,
  lg: 22,
  full: 999,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const SHADOW = {
  shadowColor: "#0F172A",
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.08,
  shadowRadius: 12,
  elevation: 4,
} as const;

export const SHADOW_SM = {
  shadowColor: "#0F172A",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.06,
  shadowRadius: 6,
  elevation: 2,
} as const;

export type Priority = "High" | "Medium" | "Low";
export type ColorScheme = typeof COLORS;
export type SpacingScheme = typeof SPACING;
