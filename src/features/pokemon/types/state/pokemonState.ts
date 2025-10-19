/**
 * Tipos de estado Redux para Pokemon
 */

import type {
  Pokemon,
  PokemonListItem,
  PokemonId
} from "../domain/pokemon";
import type {
  PokemonFilters,
  Pagination,
  SearchHistoryItem
} from "../domain/filters";
import type { LoadingStatus } from "@shared/types";
import type { PokemonErrorCode } from "../api/pokemon";

// ============================================================================
// Pokemon State Types
// ============================================================================

/**
 * Estado principal do Pokemon no Redux
 */
export interface PokemonState {
  // Lista de Pokemon
  list: PokemonListItem[];

  // Pokemon selecionado
  selected: Pokemon | null;

  // Filtros
  filters: PokemonFilters;

  // Status de carregamento
  loading: LoadingStatus;

  // Erro atual
  error: string | null;

  // Código do erro
  errorCode: PokemonErrorCode | null;

  // Paginação
  pagination: Pagination;

  // Histórico de busca
  searchHistory: SearchHistoryItem[];

  // Cache de Pokemon detalhados
  cache: Record<PokemonId, Pokemon>;
}

/**
 * Estado inicial do Pokemon
 */
export const initialPokemonState: PokemonState = {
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

// ============================================================================
// Favorites State Types
// ============================================================================

/**
 * Estado dos favoritos
 */
export interface FavoritesState {
  // Lista de Pokemon favoritos
  items: Pokemon[];

  // Status de carregamento
  loading: LoadingStatus;

  // Erro atual
  error: string | null;

  // Código do erro
  errorCode: PokemonErrorCode | null;
}

/**
 * Estado inicial dos favoritos
 */
export const initialFavoritesState: FavoritesState = {
  items: [],
  loading: "idle",
  error: null,
  errorCode: null,
};

// ============================================================================
// Comparison State Types
// ============================================================================

/**
 * Estado da comparação
 */
export interface ComparisonState {
  // Lista de Pokemon para comparação
  items: Pokemon[];

  // Status de carregamento
  loading: LoadingStatus;

  // Erro atual
  error: string | null;

  // Código do erro
  errorCode: PokemonErrorCode | null;

  // Máximo de itens para comparação
  maxItems: number;
}

/**
 * Estado inicial da comparação
 */
export const initialComparisonState: ComparisonState = {
  items: [],
  loading: "idle",
  error: null,
  errorCode: null,
  maxItems: 4,
};

// ============================================================================
// Pokemon Actions Types
// ============================================================================

/**
 * Ações do Pokemon
 */
export interface PokemonActions {
  // Lista
  setPokemonList: (payload: { list: PokemonListItem[] }) => void;
  addPokemonToList: (payload: { pokemon: PokemonListItem }) => void;
  updatePokemonInList: (payload: { id: PokemonId; pokemon: PokemonListItem }) => void;
  removePokemonFromList: (payload: { id: PokemonId }) => void;
  clearPokemonList: () => void;

  // Pokemon selecionado
  setSelectedPokemon: (payload: { pokemon: Pokemon | null }) => void;
  clearSelectedPokemon: () => void;

  // Filtros
  setFilters: (payload: { filters: Partial<PokemonFilters> }) => void;
  clearFilters: () => void;
  updateFilter: (payload: { key: keyof PokemonFilters; value: any }) => void;

  // Paginação
  setPagination: (payload: { pagination: Partial<Pagination> }) => void;
  setCurrentPage: (payload: { page: number }) => void;
  setItemsPerPage: (payload: { itemsPerPage: number }) => void;

  // Cache
  addToCache: (payload: { pokemon: Pokemon }) => void;
  removeFromCache: (payload: { id: PokemonId }) => void;
  clearCache: () => void;

  // Histórico de busca
  addToSearchHistory: (payload: { item: SearchHistoryItem }) => void;
  clearSearchHistory: () => void;
  removeFromSearchHistory: (payload: { index: number }) => void;

  // Loading e erro
  setLoading: (payload: { loading: LoadingStatus }) => void;
  setError: (payload: { error: string; code: PokemonErrorCode }) => void;
  clearError: () => void;
}

// ============================================================================
// Favorites Actions Types
// ============================================================================

/**
 * Ações dos favoritos
 */
export interface FavoritesActions {
  // Favoritos
  addToFavorites: (payload: { pokemon: Pokemon }) => void;
  removeFromFavorites: (payload: { id: PokemonId }) => void;
  toggleFavorite: (payload: { pokemon: Pokemon }) => void;
  clearFavorites: () => void;
  setFavorites: (payload: { favorites: Pokemon[] }) => void;

  // Loading e erro
  setLoading: (payload: { loading: LoadingStatus }) => void;
  setError: (payload: { error: string; code: PokemonErrorCode }) => void;
  clearError: () => void;
}

// ============================================================================
// Comparison Actions Types
// ============================================================================

/**
 * Ações da comparação
 */
export interface ComparisonActions {
  // Comparação
  addToComparison: (payload: { pokemon: Pokemon }) => void;
  removeFromComparison: (payload: { id: PokemonId }) => void;
  toggleComparison: (payload: { pokemon: Pokemon }) => void;
  clearComparison: () => void;
  setComparison: (payload: { items: Pokemon[] }) => void;

  // Loading e erro
  setLoading: (payload: { loading: LoadingStatus }) => void;
  setError: (payload: { error: string; code: PokemonErrorCode }) => void;
  clearError: () => void;
}

// ============================================================================
// Pokemon Selectors Types
// ============================================================================

/**
 * Seletores do Pokemon
 */
export interface PokemonSelectors {
  // Estado básico
  isLoading: (state: { pokemon: PokemonState }) => boolean;
  hasError: (state: { pokemon: PokemonState }) => boolean;

  // Lista
  pokemonList: (state: { pokemon: PokemonState }) => PokemonListItem[];
  filteredList: (state: { pokemon: PokemonState }) => PokemonListItem[];
  sortedList: (state: { pokemon: PokemonState }) => PokemonListItem[];

  // Pokemon selecionado
  selectedPokemon: (state: { pokemon: PokemonState }) => Pokemon | null;

  // Filtros
  currentFilters: (state: { pokemon: PokemonState }) => PokemonFilters;
  hasActiveFilters: (state: { pokemon: PokemonState }) => boolean;

  // Paginação
  currentPagination: (state: { pokemon: PokemonState }) => Pagination;
  canGoNext: (state: { pokemon: PokemonState }) => boolean;
  canGoPrevious: (state: { pokemon: PokemonState }) => boolean;

  // Cache
  cachedPokemon: (state: { pokemon: PokemonState }, id: PokemonId) => Pokemon | null;

  // Histórico
  searchHistory: (state: { pokemon: PokemonState }) => SearchHistoryItem[];
}

// ============================================================================
// Favorites Selectors Types
// ============================================================================

/**
 * Seletores dos favoritos
 */
export interface FavoritesSelectors {
  // Estado básico
  isLoading: (state: { favorites: FavoritesState }) => boolean;
  hasError: (state: { favorites: FavoritesState }) => boolean;

  // Favoritos
  favorites: (state: { favorites: FavoritesState }) => Pokemon[];
  favoritesCount: (state: { favorites: FavoritesState }) => number;
  isFavorite: (state: { favorites: FavoritesState }, id: PokemonId) => boolean;
}

// ============================================================================
// Comparison Selectors Types
// ============================================================================

/**
 * Seletores da comparação
 */
export interface ComparisonSelectors {
  // Estado básico
  isLoading: (state: { comparison: ComparisonState }) => boolean;
  hasError: (state: { comparison: ComparisonState }) => boolean;

  // Comparação
  comparisonItems: (state: { comparison: ComparisonState }) => Pokemon[];
  comparisonCount: (state: { comparison: ComparisonState }) => number;
  canAddMore: (state: { comparison: ComparisonState }) => boolean;
  isInComparison: (state: { comparison: ComparisonState }, id: PokemonId) => boolean;
}

// ============================================================================
// Pokemon Thunk Types
// ============================================================================

/**
 * Argumentos para thunk de busca de lista
 */
export interface FetchPokemonListThunkArgs {
  page?: number;
  limit?: number;
  filters?: Partial<PokemonFilters>;
}

/**
 * Argumentos para thunk de busca por ID
 */
export interface FetchPokemonByIdThunkArgs {
  id: PokemonId;
  useCache?: boolean;
}

/**
 * Argumentos para thunk de busca por nome
 */
export interface FetchPokemonByNameThunkArgs {
  name: string;
  useCache?: boolean;
}

/**
 * Argumentos para thunk de busca com filtros
 */
export interface SearchPokemonThunkArgs {
  filters: PokemonFilters;
  page?: number;
  limit?: number;
}

// ============================================================================
// Pokemon State Helpers
// ============================================================================

/**
 * Verifica se está carregando
 */
export const isLoading = (state: PokemonState): boolean => {
  return state.loading === "loading";
};

/**
 * Verifica se há erro
 */
export const hasError = (state: PokemonState): boolean => {
  return state.error !== null;
};

/**
 * Verifica se há filtros ativos
 */
export const hasActiveFilters = (state: PokemonState): boolean => {
  return !!(
    state.filters.search ||
    state.filters.type ||
    state.filters.generation ||
    state.filters.rarity ||
    state.filters.minHeight ||
    state.filters.maxHeight ||
    state.filters.minWeight ||
    state.filters.maxWeight ||
    state.filters.minBaseExperience ||
    state.filters.maxBaseExperience
  );
};

/**
 * Obtém Pokemon do cache
 */
export const getCachedPokemon = (state: PokemonState, id: PokemonId): Pokemon | null => {
  return state.cache[id] || null;
};

/**
 * Verifica se Pokemon está no cache
 */
export const isPokemonCached = (state: PokemonState, id: PokemonId): boolean => {
  return id in state.cache;
};
