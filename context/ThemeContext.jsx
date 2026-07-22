import React, { createContext, useContext, useState, useCallback, useMemo } from "react";

export const DARK_COLORS = {
  bg: "#0A0B1A",
  bgCard: "#12132A",
  bgAlt: "#1A1B35",
  bgInput: "#1E1F3A",
  surface: "#12132A",
  surfaceAlt: "#1A1B35",
  surfaceBorder: "rgba(255,255,255,0.07)",
  primary: "#C58A00",
  primaryDark: "#A37000",
  primaryLight: "#E5A823",
  primarySoft: "rgba(197,138,0,0.18)",
  primaryGradient: ["#B37A00", "#C58A00"],
  accent: "#0EA5E9",
  accentGradient: ["#164E63", "#0EA5E9"],
  success: "#10B981",
  successSoft: "rgba(16,185,129,0.15)",
  successGradient: ["#064E3B", "#10B981"],
  warning: "#F59E0B",
  warningSoft: "rgba(245,158,11,0.15)",
  warningGradient: ["#78350F", "#D97706"],
  danger: "#EF4444",
  dangerSoft: "rgba(239,68,68,0.15)",
  text: "#FFFFFF",
  textMuted: "#8B8DB8",
  textLight: "#5B5E8A",
  textSubtitle: "#E5A823",
  border: "rgba(255,255,255,0.07)",
  white: "#FFFFFF",
  black: "#000000",
  badgeCompleted: "#10B981",
  badgeInProgress: "#C58A00",
  badgePending: "#F59E0B",
  bgLight: "#0A0B1A",
};

export const LIGHT_COLORS = {
  bg: "#FBF9F5",
  bgCard: "#FFFFFF",
  bgAlt: "#F7F3EC",
  bgInput: "#F5F0E8",
  surface: "#FFFFFF",
  surfaceAlt: "#F7F3EC",
  surfaceBorder: "#F0EAE0",
  primary: "#C58A00",
  primaryDark: "#A37000",
  primaryLight: "#D4960B",
  primarySoft: "rgba(197,138,0,0.10)",
  primaryGradient: ["#D4960B", "#C58A00"],
  accent: "#0EA5E9",
  accentGradient: ["#0284C7", "#0EA5E9"],
  success: "#10B981",
  successSoft: "rgba(16,185,129,0.10)",
  successGradient: ["#059669", "#10B981"],
  warning: "#F59E0B",
  warningSoft: "rgba(245,158,11,0.10)",
  warningGradient: ["#D97706", "#F59E0B"],
  danger: "#EF4444",
  dangerSoft: "rgba(239,68,68,0.10)",
  text: "#1A1817",
  textMuted: "#75716D",
  textLight: "#A09B94",
  textSubtitle: "#B57D0D",
  border: "#EFEAE2",
  white: "#FFFFFF",
  black: "#000000",
  badgeCompleted: "#10B981",
  badgeInProgress: "#C58A00",
  badgePending: "#F59E0B",
  bgLight: "#FBF9F5",
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = useCallback(() => setIsDark((prev) => !prev), []);
  const colors = useMemo(() => (isDark ? DARK_COLORS : LIGHT_COLORS), [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
