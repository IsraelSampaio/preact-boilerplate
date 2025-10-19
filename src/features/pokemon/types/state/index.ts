/**
 * State types para Pokemon
 */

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
} from "./pokemonState";

export {
  initialPokemonState,
  initialFavoritesState,
  initialComparisonState,
  isLoading,
  hasError,
  hasActiveFilters,
  getCachedPokemon,
  isPokemonCached,
} from "./pokemonState";
