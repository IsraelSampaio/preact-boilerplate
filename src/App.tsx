import { Router } from "preact-router";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { Provider } from "react-redux";
import { store } from "@/store/index";
import { lightTheme, darkTheme } from "@/theme/theme";
import { useTheme } from "@/features/shared/hooks/index";
import { PWAInstallPrompt } from "@/components/PWAInstallPrompt";
import {
  HomePage,
  PokemonListPage,
  PokemonDetailsPage,
  FavoritesPage,
  ComparisonPage,
  SettingsPage,
} from "@/features/pokemon/index";

const AppContent = () => {
  const { theme } = useTheme();
  const currentTheme = theme === "dark" ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={currentTheme}>
      <CssBaseline />
      <PWAInstallPrompt />
      <Router>
        <HomePage path="/" />
        <PokemonListPage path="/pokemon" />
        <PokemonDetailsPage path="/pokemon/:id" />
        <FavoritesPage path="/favorites" />
        <ComparisonPage path="/comparison" />
        <SettingsPage path="/settings" />
        <div path="/about">Sobre - Em desenvolvimento</div>
      </Router>
    </ThemeProvider>
  );
};

export const App = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};
