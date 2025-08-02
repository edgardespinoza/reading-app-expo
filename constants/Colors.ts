/**
 * Unified color system with theme support and specific branding colors
 */
const tintColorLight = "#0a7ea4";
const tintColorDark = "#fff";

export const Colors = {
  // Branding colors
  primary: "#157EF8", // Main brand color (used in splash screen)
  primaryDark: "#0D5DB1", // 30% darker
  primaryLight: "#E1EDFF", // 90% lighter
  secondary: "#FF9800", // Accent color
  secondaryDark: "#C66900",
  secondaryLight: "#FFE0B2",

  // Status colors
  success: "#2DBE5D",
  error: "#FF382D",
  warning: "#FF8A00",
  info: "#4DA6FF",

  // Theme-agnostic utilities
  overlay: "rgba(21,126,248,0.08)",
  focus: "#42A5F5",

  // Light theme
  light: {
    text: "#11181C",
    background: "#fff",
    surface: "#F5F8FF",
    card: "#F0F5FF",
    tint: tintColorLight,
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
    textPrimary: "#1A1A1A",
    textSecondary: "#4A4A4A",
    textTertiary: "#767676",
    textInverted: "#FFFFFF",
    border: "#D0DDF0",
    separator: "#E6ECF2",
  },

  // Dark theme
  dark: {
    text: "#ECEDEE",
    background: "#10131A",
    surface: "#181C24",
    card: "#1E2330",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
    textPrimary: "#F5F8FF",
    textSecondary: "#B0B8C1",
    textTertiary: "#7A8599",
    textInverted: "#FFFFFF",
    border: "#2D3548",
    separator: "#252A38",
  },
};
