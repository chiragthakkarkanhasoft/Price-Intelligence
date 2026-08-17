"use client";

import { createTheme } from "@mui/material/styles";
import { textColors } from "@/theme/colors";

declare module "@mui/material/styles" {
  interface Palette {
    softPurple: Palette["primary"];
    successSoft: Palette["primary"];
    warningSoft: Palette["primary"];
    errorSoft: Palette["primary"];
    infoSoft: Palette["primary"];
  }
  interface PaletteOptions {
    softPurple?: PaletteOptions["primary"];
    successSoft?: PaletteOptions["primary"];
    warningSoft?: PaletteOptions["primary"];
    errorSoft?: PaletteOptions["primary"];
    infoSoft?: PaletteOptions["primary"];
  }
}

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#6C5CE7",
      light: "#A29BFE",
      dark: "#5649C0",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#6366F1",
      light: "#A5B4FC",
      dark: "#4338CA",
    },
    success: {
      main: "#0F9D58",
      light: "#86EFAC",
      dark: "#0B7A44",
    },
    warning: {
      main: "#E67A00",
      light: "#FCD34D",
      dark: "#C26600",
    },
    error: {
      main: "#E53935",
      light: "#FCA5A5",
      dark: "#C62828",
    },
    info: {
      main: "#3B6FE8",
      light: "#93C5FD",
      dark: "#2F5BC4",
    },
    background: {
      default: "#F5F6FA",
      paper: "#FFFFFF",
    },
    text: {
      primary: textColors.primary,
      secondary: textColors.secondary,
      disabled: textColors.subtle,
    },
    divider: "#E8ECF1",
    softPurple: {
      main: "#F3F0FF",
      light: "#F8F6FF",
      dark: "#E8E4FF",
      contrastText: textColors.accent,
    },
    successSoft: {
      main: "#E8F8EF",
      contrastText: textColors.success,
    },
    warningSoft: {
      main: "#FFF4E5",
      contrastText: textColors.warning,
    },
    errorSoft: {
      main: "#FDECEC",
      contrastText: textColors.danger,
    },
    infoSoft: {
      main: "#EEF3FD",
      contrastText: textColors.link,
    },
  },
  typography: {
    fontFamily: [
      "var(--font-inter)",
      "Inter",
      "Roboto",
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Helvetica",
      "Arial",
      "sans-serif",
    ].join(","),
    h1: {
      fontSize: "1.5rem",
      fontWeight: 700,
      lineHeight: 1.3,
      color: textColors.heading,
    },
    h2: {
      fontSize: "1.125rem",
      fontWeight: 600,
      lineHeight: 1.4,
      color: textColors.heading,
    },
    h3: {
      fontSize: "0.9375rem",
      fontWeight: 600,
      lineHeight: 1.4,
      color: textColors.heading,
    },
    h4: {
      fontSize: "0.875rem",
      fontWeight: 600,
      lineHeight: 1.4,
      color: textColors.primary,
    },
    h5: {
      fontSize: "0.8125rem",
      fontWeight: 600,
      lineHeight: 1.4,
      color: textColors.primary,
    },
    h6: {
      fontSize: "0.75rem",
      fontWeight: 600,
      lineHeight: 1.4,
      color: textColors.primary,
    },
    subtitle1: {
      fontSize: "0.8125rem",
      fontWeight: 400,
      color: textColors.secondary,
    },
    subtitle2: {
      fontSize: "0.75rem",
      fontWeight: 500,
      color: textColors.muted,
    },
    body1: {
      fontSize: "0.875rem",
      fontWeight: 400,
      lineHeight: 1.5,
      color: textColors.body,
    },
    body2: {
      fontSize: "0.8125rem",
      fontWeight: 400,
      lineHeight: 1.5,
      color: textColors.secondary,
    },
    caption: {
      fontSize: "0.6875rem",
      fontWeight: 400,
      color: textColors.subtle,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
      fontSize: "0.8125rem",
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    "none",
    "0px 1px 2px rgba(15, 23, 42, 0.04), 0px 1px 3px rgba(15, 23, 42, 0.06)",
    "0px 1px 3px rgba(15, 23, 42, 0.06), 0px 2px 6px rgba(15, 23, 42, 0.04)",
    "0px 2px 8px rgba(15, 23, 42, 0.06)",
    "0px 4px 12px rgba(15, 23, 42, 0.08)",
    "0px 6px 16px rgba(15, 23, 42, 0.08)",
    "0px 8px 20px rgba(15, 23, 42, 0.1)",
    "0px 10px 24px rgba(15, 23, 42, 0.1)",
    "0px 12px 28px rgba(15, 23, 42, 0.12)",
    "0px 14px 32px rgba(15, 23, 42, 0.12)",
    "0px 16px 36px rgba(15, 23, 42, 0.14)",
    "0px 18px 40px rgba(15, 23, 42, 0.14)",
    "0px 20px 44px rgba(15, 23, 42, 0.16)",
    "0px 22px 48px rgba(15, 23, 42, 0.16)",
    "0px 24px 52px rgba(15, 23, 42, 0.18)",
    "0px 26px 56px rgba(15, 23, 42, 0.18)",
    "0px 28px 60px rgba(15, 23, 42, 0.2)",
    "0px 30px 64px rgba(15, 23, 42, 0.2)",
    "0px 32px 68px rgba(15, 23, 42, 0.22)",
    "0px 34px 72px rgba(15, 23, 42, 0.22)",
    "0px 36px 76px rgba(15, 23, 42, 0.24)",
    "0px 38px 80px rgba(15, 23, 42, 0.24)",
    "0px 40px 84px rgba(15, 23, 42, 0.26)",
    "0px 42px 88px rgba(15, 23, 42, 0.26)",
    "0px 44px 92px rgba(15, 23, 42, 0.28)",
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#F5F6FA",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
        contained: {
          padding: "8px 16px",
        },
        outlined: {
          borderColor: "#E2E8F0",
          color: textColors.nav,
          backgroundColor: "#FFFFFF",
          "&:hover": {
            borderColor: "#CBD5E1",
            backgroundColor: "#F8FAFC",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow:
            "0px 1px 2px rgba(26, 23, 68, 0.04), 0px 1px 3px rgba(26, 23, 68, 0.06)",
          border: "1px solid #EEF1F6",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
        elevation1: {
          boxShadow:
            "0px 1px 2px rgba(26, 23, 68, 0.04), 0px 1px 3px rgba(26, 23, 68, 0.06)",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          fontSize: "0.6875rem",
          height: 22,
        },
        sizeSmall: {
          height: 20,
          fontSize: "0.625rem",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: "#EEF1F6",
          padding: "10px 12px",
          fontSize: "0.8125rem",
          color: textColors.body,
        },
        head: {
          fontWeight: 600,
          color: textColors.muted,
          backgroundColor: "#FAFBFC",
          fontSize: "0.75rem",
          whiteSpace: "nowrap",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: "1px solid #EEF1F6",
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          fontSize: "0.8125rem",
          backgroundColor: "#FFFFFF",
          color: textColors.strong,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: "#FFFFFF",
          color: textColors.strong,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#E2E8F0",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#CBD5E1",
          },
        },
        input: {
          padding: "8.5px 12px",
          fontSize: "0.8125rem",
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontSize: "0.75rem",
          backgroundColor: textColors.primary,
        },
      },
    },
  },
});

export default theme;
