import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  FavoritesState,
  Pokemon,
  PokemonId,
  PokemonErrorCode
} from "../types";
import type { RootState, AppDispatch } from "@store/index";

const FAVORITES_STORAGE_KEY = "pokemon-app-favorites";

/**
 * Carrega favoritos do localStorage
 */
const loadFavoritesFromStorage = (): Pokemon[] => {
  try {
    const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Erro ao carregar favoritos do localStorage:', error);
    return [];
  }
};

/**
 * Salva favoritos no localStorage
 */
const saveFavoritesToStorage = (favorites: Pokemon[]): void => {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.error('Erro ao salvar favoritos no localStorage:', error);
  }
};

const initialState: FavoritesState = {
  items: loadFavoritesFromStorage(),
  loading: "idle",
  error: null,
  errorCode: null,
};

export const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addToFavorites: (state, action: PayloadAction<{ pokemon: Pokemon }>) => {
      const pokemon = action.payload.pokemon;
      const existingIndex = state.items.findIndex(
        (item) => item.id === pokemon.id,
      );

      if (existingIndex === -1) {
        state.items.push(pokemon);
        saveFavoritesToStorage(state.items);
      }
    },
    removeFromFavorites: (state, action: PayloadAction<{ id: PokemonId }>) => {
      const pokemonId = action.payload.id;
      state.items = state.items.filter((item) => item.id !== pokemonId);
      saveFavoritesToStorage(state.items);
    },
    toggleFavorite: (state, action: PayloadAction<{ pokemon: Pokemon }>) => {
      const pokemon = action.payload.pokemon;
      const existingIndex = state.items.findIndex(
        (item) => item.id === pokemon.id,
      );

      if (existingIndex === -1) {
        state.items.push(pokemon);
      } else {
        state.items.splice(existingIndex, 1);
      }

      saveFavoritesToStorage(state.items);
    },
    clearFavorites: (state) => {
      state.items = [];
      saveFavoritesToStorage(state.items);
    },
    setFavorites: (state, action: PayloadAction<{ favorites: Pokemon[] }>) => {
      state.items = action.payload.favorites;
      saveFavoritesToStorage(state.items);
    },
    setLoading: (state, action: PayloadAction<{ loading: "idle" | "loading" | "success" | "error" }>) => {
      state.loading = action.payload.loading;
    },
    setError: (state, action: PayloadAction<{ error: string; code: PokemonErrorCode }>) => {
      state.error = action.payload.error;
      state.errorCode = action.payload.code;
      state.loading = "error";
    },
    clearError: (state) => {
      state.error = null;
      state.errorCode = null;
    },
  },
});

export const {
  addToFavorites,
  removeFromFavorites,
  toggleFavorite,
  clearFavorites,
  setFavorites,
  setLoading,
  setError,
  clearError,
} = favoritesSlice.actions;

// Selectors
export const selectFavorites = (state: RootState) => state.favorites.items;
export const selectFavoritesCount = (state: RootState) => state.favorites.items.length;
export const selectFavoritesLoading = (state: RootState) => state.favorites.loading;
export const selectFavoritesError = (state: RootState) => state.favorites.error;

// Thunk para sincronizar com localStorage
export const syncFavoritesFromStorage = () => (dispatch: AppDispatch) => {
  try {
    const savedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (savedFavorites) {
      const favorites = JSON.parse(savedFavorites);
      dispatch(setFavorites({ favorites }));
    }
  } catch (error) {
    console.error("Error loading favorites from storage:", error);
  }
};

export default favoritesSlice.reducer;
