/**
 * Declarações de módulo para estender os tipos do MUI
 * Permite que o TypeScript reconheça as customizações do tema
 */

import "@mui/material/styles";
import type { CustomPalette, CustomTypography, CustomComponents } from "./types";

// ============================================================================
// Palette Augmentation
// ============================================================================

declare module "@mui/material/styles" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface Palette extends CustomPalette {}
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface PaletteOptions extends CustomPalette {}
}

// ============================================================================
// Typography Augmentation
// ============================================================================

declare module "@mui/material/styles" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface Typography extends CustomTypography {}
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface TypographyOptions extends CustomTypography {}
}

// ============================================================================
// Components Augmentation
// ============================================================================

declare module "@mui/material/styles" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface Components extends CustomComponents {}
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface ComponentsOptions extends CustomComponents {}
}

// ============================================================================
// Theme Augmentation
// ============================================================================

declare module "@mui/material/styles" {
  interface Theme {
    palette: Palette & CustomPalette;
    typography: Typography & CustomTypography;
    components: Components & CustomComponents;
  }

  interface ThemeOptions {
    palette?: PaletteOptions & CustomPalette;
    typography?: TypographyOptions & CustomTypography;
    components?: ComponentsOptions & CustomComponents;
  }
}

// ============================================================================
// Component Props Augmentation
// ============================================================================

declare module "@mui/material/Button" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface ButtonPropsVariantOverrides {
    // Adicionar variantes customizadas se necessário
  }
}

declare module "@mui/material/Card" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface CardPropsVariantOverrides {
    // Adicionar variantes customizadas se necessário
  }
}

declare module "@mui/material/AppBar" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface AppBarPropsVariantOverrides {
    // Adicionar variantes customizadas se necessário
  }
}
