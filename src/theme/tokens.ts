export const themeTokens = {
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    xxl: "3rem",
  },
  radius: {
    sm: "0.75rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    full: "9999px",
  },
  typography: {
    display: "clamp(2rem, 3vw, 3.5rem)",
    h1: "2rem",
    h2: "1.5rem",
    body: "1rem",
    caption: "0.875rem",
  },
  shadows: {
    soft: "0 12px 28px -20px rgba(0,0,0,0.55)",
    card: "0 24px 50px -32px rgba(0,0,0,0.6)",
    focus: "0 0 0 2px rgba(148, 163, 184, 0.5)",
  },
  animation: {
    fast: "140ms",
    normal: "220ms",
    slow: "420ms",
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  colors: {
    bg: "#090d14",
    bgElevated: "#101722",
    panel: "rgba(14, 20, 32, 0.74)",
    border: "rgba(255, 255, 255, 0.16)",
    text: "#f8fafc",
    textMuted: "rgba(241, 245, 249, 0.68)",
    accent: "#38bdf8",
    success: "#22c55e",
    warning: "#f59e0b",
    danger: "#ef4444",
  },
} as const;

export type ThemeTokens = typeof themeTokens;
