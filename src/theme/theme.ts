import { createTheme } from "@mui/material/styles";
import type { ThemeMode } from "./types";
import { THEME_COLORS, TYPOGRAPHY_CONFIG, COMPONENT_STYLES } from "./types";

export const lightTheme = createTheme({
  palette: {
    mode: "light" as ThemeMode,
    ...THEME_COLORS.light,
  },
  typography: TYPOGRAPHY_CONFIG,
  components: COMPONENT_STYLES.light,
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark" as ThemeMode,
    ...THEME_COLORS.dark,
  },
  typography: TYPOGRAPHY_CONFIG,
  components: COMPONENT_STYLES.dark,
});
