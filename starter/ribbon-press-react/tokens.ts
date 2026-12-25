// Typed design tokens for Ribbon Press (light theme)
export const KF_TOKENS = {
  name: "Ribbon Press",
  mode: "light" as const,
  colors: {
    bg: "#fdfdfc",
    surface: "#ffffff",
    mutedSurface: "#f4f2ee",
    ink: "#21201c",
    muted: "#63635e",
    border: "#e6e4df",
    borderStrong: "#cfc9be",
    accent: "#d6246e",
    accentHover: "#b81d5d",
    onAccent: "#ffffff",
    link: "#a81c55",
    error: "#b91c1c",
    success: "#15803d",
  },
  fonts: {
    display: "\"Newsreader\", Georgia, serif",
    sans: "\"Inter\", system-ui, sans-serif",
  },
  radius: "12px",
} as const;
