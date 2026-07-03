export const colors = {
  bg: "#FFF6E9",
  bgAlt: "#FFEFD9",
  ink: "#3A3238",
  inkSoft: "#6B6068",
  white: "#FFFFFF",
  outline: "#3A3238",

  coral: "#FF8A6B",
  peach: "#FFB37A",
  sun: "#FFD34E",
  mint: "#7ED9B0",
  sky: "#8FD0F0",
  lilac: "#C6A8F0",

  optionA: "#FFD34E",
  optionB: "#8FD0F0",

  shadow: "rgba(58,50,56,0.9)",
} as const;

export const fonts = {
  hand: "Caveat_700Bold",
  handRegular: "Caveat_400Regular",
  body: "Nunito_600SemiBold",
  bodyBold: "Nunito_800ExtraBold",
} as const;

export const radius = {
  sm: 14,
  md: 22,
  lg: 32,
  pill: 999,
} as const;

export const spacing = (n: number) => n * 8;
