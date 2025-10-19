/**
 * Types da feature Pokemon
 * Centraliza todos os tipos relacionados aos Pokemon
 */

// Domain types
export type {
  // Pokemon
  PokemonId,
  PokemonTypeName,
  StatName,
  PokemonType,
  PokemonTypeSlot,
  PokemonStat,
  PokemonStatSlot,
  PokemonAbility,
  PokemonAbilitySlot,
  PokemonSprites,
  Pokemon,
  PokemonListItem,
  PokemonListResponse,
  PokemonTypeItem,
  PokemonTypesResponse,
  CreatePokemonData,
  UpdatePokemonData,
  PokemonBasic,
  PokemonWithStats,
  PokemonWithTypes,
} from "./domain/pokemon";

export {
  getHeightInMeters,
  getWeightInKg,
  getPrimaryType,
  getAllTypes,
  hasType,
  getStat,
  getAllStats,
  getTotalStats,
  getMainImageUrl,
  getShinyImageUrl,
  hasImage,
  extractIdFromUrl,
  generateImageUrl,
  generateShinyImageUrl,
} from "./domain/pokemon";

export type {
  // Filters
  SortBy,
  SortOrder,
  PokemonGeneration,
  PokemonRarity,
  PokemonFilters,
  Pagination,
  PaginationParams,
  SearchHistoryItem,
  SearchSuggestion,
} from "./domain/filters";

export {
  initialPokemonFilters,
  initialPagination,
  hasActiveFilters,
  clearFilters,
  applyFilters,
  applySorting,
  getOffset,
  canGoNext,
  canGoPrevious,
  getPageInfo,
  calculateTotalPages,
  createPaginationParams,
} from "./domain/filters";

// API types
export type {
  // GraphQL Operations
  PokemonListQueryVariables,
  PokemonListQueryResponse,
  PokemonByIdQueryVariables,
  PokemonByIdQueryResponse,
  PokemonByNameQueryVariables,
  PokemonByNameQueryResponse,
  PokemonTypesQueryVariables,
  PokemonTypesQueryResponse,

  // REST API Types
  PokemonListParams,
  PokemonListApiResponse,
  PokemonApiResponse,
  PokemonTypesApiResponse,

  // Error Types
  PokemonApiError,
  PokemonErrorCode,

  // Service Interface
  PokemonApiService,

  // Response Helpers
  PokemonApiResult,
  PokemonSearchResult,
  PokemonByTypeResult,
} from "./api";

// State types
export type {
  // Pokemon State
  PokemonState,
  PokemonActions,
  PokemonSelectors,
  FetchPokemonListThunkArgs,
  FetchPokemonByIdThunkArgs,
  FetchPokemonByNameThunkArgs,
  SearchPokemonThunkArgs,

  // Favorites State
  FavoritesState,
  FavoritesActions,
  FavoritesSelectors,

  // Comparison State
  ComparisonState,
  ComparisonActions,
  ComparisonSelectors,
} from "./state";

export {
  initialPokemonState,
  initialFavoritesState,
  initialComparisonState,
  isLoading,
  hasError,
  getCachedPokemon,
  isPokemonCached,
} from "./state";

// Component types
export type {
  // PokemonCard
  PokemonCardProps,
  PokemonCardPresentationProps,
  PokemonCardEvents,
  PokemonCardState,
  PokemonCardVariant,
  PokemonCardComponent,
  PokemonCardPresentationComponent,
  UsePokemonCardReturn,
  PokemonCardDisplayConfig,
  PokemonCardInteractionConfig,
  PokemonCardAnimationConfig,

  // PokemonList
  PokemonListProps,
  PokemonListPresentationProps,
  PokemonListEvents,
  PokemonListState,
  PokemonListLayoutConfig,
  PokemonListComponent,
  PokemonListPresentationComponent,
  UsePokemonListReturn,
  PokemonListDisplayConfig,
  PokemonListInteractionConfig,
  PokemonListPerformanceConfig,
} from "./components";

export {
  POKEMON_CARD_VARIANTS,
  POKEMON_LIST_LAYOUT_CONFIG,
} from "./components";
