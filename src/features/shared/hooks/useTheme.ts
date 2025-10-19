/**
 * Hook para gerenciar o tema da aplicação
 * Inclui persistência no localStorage e detecção de preferência do sistema
 */

import { useEffect } from "preact/hooks";
import { useAppDispatch, useAppSelector } from "./index";
import { setTheme, setThemeMode, toggleTheme as toggleThemeAction } from "../store/uiSlice";

import type { UIState } from "../types/state";

const THEME_STORAGE_KEY = "pokemon-app-theme";

type ThemeMode = UIState["theme"]["mode"];

/**
 * Hook para gerenciar o tema da aplicação
 * @returns Objeto com tema atual e função para alterar o tema
 */
export const useTheme = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.ui.theme);

  /**
   * Aplica o tema no DOM
   */
  const applyTheme = (mode: ThemeMode): void => {
    const root = document.documentElement;

    // Remove classes de tema anteriores
    root.classList.remove("light", "dark");

    // Aplica o novo tema
    if (mode === "system") {
      // Detecta preferência do sistema
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.classList.add(prefersDark ? "dark" : "light");
    } else {
      root.classList.add(mode);
    }

    // Salva no localStorage
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  };

  /**
   * Altera o tema
   */
  const changeTheme = (mode: ThemeMode): void => {
    dispatch(setThemeMode(mode));
    applyTheme(mode);
  };

  /**
   * Alterna entre light e dark
   */
  const toggleTheme = (): void => {
    dispatch(toggleThemeAction());
  };

  /**
   * Detecta a preferência do sistema
   */
  const detectSystemTheme = (): "light" | "dark" => {
    if (typeof window === "undefined") return "light";

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  };

  /**
   * Inicializa o tema
   */
  const initializeTheme = (): void => {
    // Tenta carregar do localStorage
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode;

    if (savedTheme && ["light", "dark", "system"].includes(savedTheme)) {
      dispatch(setThemeMode(savedTheme));
      applyTheme(savedTheme);
    } else {
      // Se não há tema salvo, usa a preferência do sistema
      dispatch(setThemeMode("system"));
      applyTheme("system");
    }
  };

  /**
   * Escuta mudanças na preferência do sistema
   */
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (): void => {
      if (theme === "system") {
        applyTheme("system");
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [theme]);

  /**
   * Inicializa o tema na montagem
   */
  useEffect(() => {
    initializeTheme();
  }, []);

  /**
   * Aplica o tema quando ele muda
   */
  useEffect(() => {
    applyTheme(theme.mode);
  }, [theme.mode]);

  return {
    theme: theme.mode,
    changeTheme,
    toggleTheme,
    isDark: theme.mode === "dark" || (theme.mode === "system" && detectSystemTheme() === "dark"),
    isLight: theme.mode === "light" || (theme.mode === "system" && detectSystemTheme() === "light"),
  };
};
