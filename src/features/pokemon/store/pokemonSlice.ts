import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  PokemonState,
  PokemonListItem,
  Pokemon,
  PokemonFilters,
  Pagination,
  PokemonId,
  SearchHistoryItem,
  PokemonErrorCode
} from "../types";

const initialState: PokemonState = {
  list: [],
  selected: null,
  filters: {
    search: "",
    type: "",
    sortBy: "id",
    sortOrder: "asc",
  },
  loading: "idle",
  error: null,
  errorCode: null,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    hasNext: false,
    hasPrevious: false,
    itemsPerPage: 20,
    totalItems: 0,
  },
  searchHistory: [],
  cache: {},
};

export const pokemonSlice = createSlice({
  name: "pokemon",
  initialState,
  reducers: {
    // Lista
    setPokemonList: (state, action: PayloadAction<{ list: PokemonListItem[] }>) => {
      state.list = action.payload.list;
    },
    addPokemonToList: (state, action: PayloadAction<{ pokemon: PokemonListItem }>) => {
      const existingIndex = state.list.findIndex(p => p.id === action.payload.pokemon.id);
      if (existingIndex >= 0) {
        state.list[existingIndex] = action.payload.pokemon;
      } else {
        state.list.push(action.payload.pokemon);
      }
    },
    updatePokemonInList: (state, action: PayloadAction<{ id: PokemonId; pokemon: PokemonListItem }>) => {
      const index = state.list.findIndex(p => p.id === action.payload.id);
      if (index >= 0) {
        state.list[index] = action.payload.pokemon;
      }
    },
    removePokemonFromList: (state, action: PayloadAction<{ id: PokemonId }>) => {
      state.list = state.list.filter(p => p.id !== action.payload.id);
    },
    clearPokemonList: (state) => {
      state.list = [];
    },

    // Pokemon selecionado
    setSelectedPokemon: (state, action: PayloadAction<{ pokemon: Pokemon | null }>) => {
      state.selected = action.payload.pokemon;
      if (action.payload.pokemon) {
        state.cache[action.payload.pokemon.id] = action.payload.pokemon;
      }
    },
    clearSelectedPokemon: (state) => {
      state.selected = null;
    },

    // Filtros
    setFilters: (state, action: PayloadAction<{ filters: Partial<PokemonFilters> }>) => {
      state.filters = { ...state.filters, ...action.payload.filters };
    },
    clearFilters: (state) => {
      state.filters = {
        search: "",
        type: "",
        sortBy: "id",
        sortOrder: "asc",
      };
    },
    updateFilter: (state, action: PayloadAction<{ key: keyof PokemonFilters; value: any }>) => {
      (state.filters as any)[action.payload.key] = action.payload.value;
    },

    // Paginação
    setPagination: (state, action: PayloadAction<{ pagination: Partial<Pagination> }>) => {
      state.pagination = { ...state.pagination, ...action.payload.pagination };
    },
    setCurrentPage: (state, action: PayloadAction<{ page: number }>) => {
      state.pagination.currentPage = action.payload.page;
    },
    setItemsPerPage: (state, action: PayloadAction<{ itemsPerPage: number }>) => {
      state.pagination.itemsPerPage = action.payload.itemsPerPage;
      state.pagination.currentPage = 1; // Reset to first page
    },

    // Cache
    addToCache: (state, action: PayloadAction<{ pokemon: Pokemon }>) => {
      state.cache[action.payload.pokemon.id] = action.payload.pokemon;
    },
    removeFromCache: (state, action: PayloadAction<{ id: PokemonId }>) => {
      delete state.cache[action.payload.id];
    },
    clearCache: (state) => {
      state.cache = {};
    },

    // Histórico de busca
    addToSearchHistory: (state, action: PayloadAction<{ item: SearchHistoryItem }>) => {
      state.searchHistory.unshift(action.payload.item);
      // Manter apenas os últimos 10 itens
      if (state.searchHistory.length > 10) {
        state.searchHistory = state.searchHistory.slice(0, 10);
      }
    },
    clearSearchHistory: (state) => {
      state.searchHistory = [];
    },
    removeFromSearchHistory: (state, action: PayloadAction<{ index: number }>) => {
      state.searchHistory.splice(action.payload.index, 1);
    },

    // Loading e erro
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
  setPokemonList,
  addPokemonToList,
  updatePokemonInList,
  removePokemonFromList,
  clearPokemonList,
  setSelectedPokemon,
  clearSelectedPokemon,
  setFilters,
  clearFilters,
  updateFilter,
  setPagination,
  setCurrentPage,
  setItemsPerPage,
  addToCache,
  removeFromCache,
  clearCache,
  addToSearchHistory,
  clearSearchHistory,
  removeFromSearchHistory,
  setLoading,
  setError,
  clearError,
} = pokemonSlice.actions;

export default pokemonSlice.reducer;
