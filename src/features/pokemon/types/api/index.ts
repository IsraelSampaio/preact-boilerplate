/**
 * API types para Pokemon
 */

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
} from "./pokemon";
