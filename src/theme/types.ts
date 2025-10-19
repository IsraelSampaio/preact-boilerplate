/**
 * Tipos para o tema MUI customizado
 */

import type { Theme, ThemeOptions } from "@mui/material/styles";

// ============================================================================
// Custom Palette Types
// ============================================================================

export interface CustomPalette {
  primary: {
    main: string;
    light: string;
    dark: string;
  };
  secondary: {
    main: string;
    light: string;
    dark: string;
  };
  background: {
    default: string;
    paper: string;
  };
}

// ============================================================================
// Custom Typography Types
// ============================================================================

export interface CustomTypography {
  fontFamily: string;
  h1: {
    fontSize: string;
    fontWeight: number;
  };
  h2: {
    fontSize: string;
    fontWeight: number;
  };
  h3: {
    fontSize: string;
    fontWeight: number;
  };
}

// ============================================================================
// Custom Components Types
// ============================================================================

export interface CustomComponents {
  MuiButton: {
    styleOverrides: {
      root: {
        textTransform: string;
        borderRadius: number;
        fontWeight: number;
      };
    };
  };
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: number;
        boxShadow: string;
      };
    };
  };
  MuiAppBar: {
    styleOverrides: {
      root: {
        boxShadow: string;
      };
    };
  };
}

// ============================================================================
// Theme Mode Types
// ============================================================================

export type ThemeMode = "light" | "dark";

// ============================================================================
// Custom Theme Interface
// ============================================================================

export interface CustomTheme extends Theme {
  palette: Theme["palette"] & CustomPalette;
  typography: Theme["typography"] & CustomTypography;
  components: Theme["components"] & CustomComponents;
}

// ============================================================================
// Theme Options Interface
// ============================================================================

export interface CustomThemeOptions extends ThemeOptions {
  palette?: ThemeOptions["palette"] & CustomPalette;
  typography?: ThemeOptions["typography"] & CustomTypography;
  components?: ThemeOptions["components"] & CustomComponents;
}

// ============================================================================
// Theme Configuration Types
// ============================================================================

export interface ThemeConfig {
  mode: ThemeMode;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  borderRadius: number;
  spacing: number;
}

// ============================================================================
// Theme Colors
// ============================================================================

export const THEME_COLORS = {
  light: {
    primary: {
      main: "#3b82f6",
      light: "#60a5fa",
      dark: "#1d4ed8",
    },
    secondary: {
      main: "#ef4444",
      light: "#f87171",
      dark: "#dc2626",
    },
    background: {
      default: "#f8fafc",
      paper: "#ffffff",
    },
  },
  dark: {
    primary: {
      main: "#60a5fa",
      light: "#93c5fd",
      dark: "#3b82f6",
    },
    secondary: {
      main: "#f87171",
      light: "#fca5a5",
      dark: "#ef4444",
    },
    background: {
      default: "#0f172a",
      paper: "#1e293b",
    },
  },
} as const;

// ============================================================================
// Typography Configuration
// ============================================================================

export const TYPOGRAPHY_CONFIG = {
  fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  h1: {
    fontSize: "2.5rem",
    fontWeight: 700,
  },
  h2: {
    fontSize: "2rem",
    fontWeight: 600,
  },
  h3: {
    fontSize: "1.5rem",
    fontWeight: 600,
  },
} as const;

// ============================================================================
// Component Styles Configuration
// ============================================================================

export const COMPONENT_STYLES = {
  light: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        },
      },
    },
  },
  dark: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.3), 0 1px 2px -1px rgb(0 0 0 / 0.3)",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.3), 0 1px 2px -1px rgb(0 0 0 / 0.3)",
        },
      },
    },
  },
} as const;
