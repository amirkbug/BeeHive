const defaultValues = {
  default: {
    kpiColors: {
      successColor: "#16A34AFF",
      successColorSecondary: "#BBF7D0FF",
      warningColor: "#F59E0BFF",
      warningColorSecondary: "#FDE68AFF",
      destructiveColor: "#DC2626FF",
      destructiveColorSecondary: "#FECACAFF",
    },
    chartsColors: {
      primary: "#F2B41CFF",
      secondary: "#F2B41C99",
      accent: "#231F20FF",
    },
  },

  ocean: {
    kpiColors: {
      successColor: "#0891B2FF",
      successColorSecondary: "#A5F3FCFF",
      warningColor: "#D97706FF",
      warningColorSecondary: "#FDE68AFF",
      destructiveColor: "#E11D48FF",
      destructiveColorSecondary: "#FECDD3FF",
    },
    chartsColors: {
      primary: "#0284C7FF",
      secondary: "#38BDF799",
      accent: "#0E7490CC",
    },
  },

  forest: {
    kpiColors: {
      successColor: "#15803DFF",
      successColorSecondary: "#BBF7D0FF",
      warningColor: "#A16207FF",
      warningColorSecondary: "#FEF08AFF",
      destructiveColor: "#B91C1CFF",
      destructiveColorSecondary: "#FECACAFF",
    },
    chartsColors: {
      primary: "#16A34AFF",
      secondary: "#86EFAC99",
      accent: "#166534CC",
    },
  },

  sunset: {
    kpiColors: {
      successColor: "#16A34AFF",
      successColorSecondary: "#BBF7D0FF",
      warningColor: "#EA580CFF",
      warningColorSecondary: "#FED7AAFF",
      destructiveColor: "#BE123CFF",
      destructiveColorSecondary: "#FECDD3FF",
    },
    chartsColors: {
      primary: "#EA580CFF",
      secondary: "#FB923C99",
      accent: "#BE185DCC",
    },
  },
};

export function chartAndKpiColors(theme) {
  return defaultValues[theme] ?? defaultValues.default;
}
