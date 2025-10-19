/**
 * Tipos de API para Pokemon
 */

import type {
  Pokemon,
  PokemonListResponse,
  PokemonTypesResponse,
  PokemonId,
  PokemonTypeName
} from "../domain/pokemon";
import type { PaginationParams } from "../domain/filters";

// ============================================================================
// GraphQL Operations
// ============================================================================

/**
 * Variáveis para query da lista de Pokemon
 */
export interface PokemonListQueryVariables {
  limit?: number;
  offset?: number;
  where?: {
    name?: { _ilike?: string };
    types?: { type?: { name?: { _eq?: PokemonTypeName } } };
  };
  order_by?: Array<{
    [key: string]: "asc" | "desc";
  }>;
}

/**
 * Resposta da query da lista de Pokemon
 */
export interface PokemonListQueryResponse {
  pokemon_v2_pokemon: Array<{
    id: PokemonId;
    name: string;
    height: number;
    weight: number;
    base_experience: number;
    order: number;
    is_default: boolean;
    pokemon_v2_pokemontypes: Array<{
      slot: number;
      pokemon_v2_type: {
        name: PokemonTypeName;
        id: number;
      };
    }>;
    pokemon_v2_pokemonstats: Array<{
      base_stat: number;
      effort: number;
      pokemon_v2_stat: {
        name: string;
        id: number;
      };
    }>;
    pokemon_v2_pokemonabilities: Array<{
      is_hidden: boolean;
      slot: number;
      pokemon_v2_ability: {
        name: string;
        id: number;
      };
    }>;
    pokemon_v2_pokemonsprites: Array<{
      sprites: string;
    }>;
  }>;
  pokemon_v2_pokemon_aggregate: {
    aggregate: {
      count: number;
    };
  };
}

/**
 * Variáveis para query de Pokemon por ID
 */
export interface PokemonByIdQueryVariables {
  id: PokemonId;
}

/**
 * Resposta da query de Pokemon por ID
 */
export interface PokemonByIdQueryResponse {
  pokemon_v2_pokemon_by_pk: {
    id: PokemonId;
    name: string;
    height: number;
    weight: number;
    base_experience: number;
    order: number;
    is_default: boolean;
    pokemon_v2_pokemontypes: Array<{
      slot: number;
      pokemon_v2_type: {
        name: PokemonTypeName;
        id: number;
      };
    }>;
    pokemon_v2_pokemonstats: Array<{
      base_stat: number;
      effort: number;
      pokemon_v2_stat: {
        name: string;
        id: number;
      };
    }>;
    pokemon_v2_pokemonabilities: Array<{
      is_hidden: boolean;
      slot: number;
      pokemon_v2_ability: {
        name: string;
        id: number;
      };
    }>;
    pokemon_v2_pokemonsprites: Array<{
      sprites: string;
    }>;
  } | null;
}

/**
 * Variáveis para query de Pokemon por nome
 */
export interface PokemonByNameQueryVariables {
  name: string;
}

/**
 * Resposta da query de Pokemon por nome
 */
export interface PokemonByNameQueryResponse {
  pokemon_v2_pokemon: Array<{
    id: PokemonId;
    name: string;
    height: number;
    weight: number;
    base_experience: number;
    order: number;
    is_default: boolean;
    pokemon_v2_pokemontypes: Array<{
      slot: number;
      pokemon_v2_type: {
        name: PokemonTypeName;
        id: number;
      };
    }>;
    pokemon_v2_pokemonstats: Array<{
      base_stat: number;
      effort: number;
      pokemon_v2_stat: {
        name: string;
        id: number;
      };
    }>;
    pokemon_v2_pokemonabilities: Array<{
      is_hidden: boolean;
      slot: number;
      pokemon_v2_ability: {
        name: string;
        id: number;
      };
    }>;
    pokemon_v2_pokemonsprites: Array<{
      sprites: string;
    }>;
  }>;
}

/**
 * Variáveis para query de tipos de Pokemon
 */
export interface PokemonTypesQueryVariables {
  limit?: number;
  offset?: number;
}

/**
 * Resposta da query de tipos de Pokemon
 */
export interface PokemonTypesQueryResponse {
  pokemon_v2_type: Array<{
    id: number;
    name: PokemonTypeName;
  }>;
  pokemon_v2_type_aggregate: {
    aggregate: {
      count: number;
    };
  };
}

// ============================================================================
// REST API Types (fallback)
// ============================================================================

/**
 * Parâmetros para busca de lista de Pokemon
 */
export interface PokemonListParams extends PaginationParams {
  search?: string;
  type?: PokemonTypeName;
  sortBy?: "id" | "name" | "height" | "weight";
  sortOrder?: "asc" | "desc";
}

/**
 * Resposta da API REST para lista de Pokemon
 */
export interface PokemonListApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{
    name: string;
    url: string;
  }>;
}

/**
 * Resposta da API REST para Pokemon individual
 */
export interface PokemonApiResponse {
  id: PokemonId;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  order: number;
  is_default: boolean;
  sprites: {
    front_default: string;
    front_shiny: string;
    back_default: string;
    back_shiny: string;
    other: {
      "official-artwork": {
        front_default: string;
        front_shiny: string;
      };
      dream_world: {
        front_default: string;
      };
      home: {
        front_default: string;
        front_female?: string;
        front_shiny?: string;
        front_shiny_female?: string;
      };
    };
  };
  types: Array<{
    slot: number;
    type: {
      name: PokemonTypeName;
      url: string;
    };
  }>;
  stats: Array<{
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }>;
  abilities: Array<{
    ability: {
      name: string;
      url: string;
    };
    is_hidden: boolean;
    slot: number;
  }>;
  species: {
    name: string;
    url: string;
  };
}

/**
 * Resposta da API REST para tipos de Pokemon
 */
export interface PokemonTypesApiResponse {
  count: number;
  results: Array<{
    name: PokemonTypeName;
    url: string;
  }>;
}

// ============================================================================
// API Error Types
// ============================================================================

/**
 * Erro de API de Pokemon
 */
export interface PokemonApiError {
  message: string;
  code: string;
  status: number;
  timestamp: string;
  details?: Record<string, unknown>;
}

/**
 * Códigos de erro específicos de Pokemon
 */
export type PokemonErrorCode =
  | "POKEMON_NOT_FOUND"
  | "INVALID_POKEMON_ID"
  | "INVALID_POKEMON_NAME"
  | "INVALID_TYPE"
  | "INVALID_FILTERS"
  | "INVALID_PAGINATION"
  | "NETWORK_ERROR"
  | "API_RATE_LIMIT"
  | "UNKNOWN_ERROR";

// ============================================================================
// API Service Interface
// ============================================================================

/**
 * Interface do serviço de API de Pokemon
 */
export interface PokemonApiService {
  /**
   * Busca lista de Pokemon
   */
  getPokemonList(params?: PokemonListParams): Promise<PokemonListResponse>;

  /**
   * Busca Pokemon por ID
   */
  getPokemonById(id: PokemonId): Promise<Pokemon>;

  /**
   * Busca Pokemon por nome
   */
  getPokemonByName(name: string): Promise<Pokemon>;

  /**
   * Busca tipos de Pokemon
   */
  getPokemonTypes(params?: PaginationParams): Promise<PokemonTypesResponse>;

  /**
   * Busca Pokemon com filtros avançados
   */
  searchPokemon(filters: PokemonListParams): Promise<PokemonListResponse>;

  /**
   * Busca múltiplos Pokemon por IDs
   */
  getPokemonByIds(ids: PokemonId[]): Promise<Pokemon[]>;

  /**
   * Busca Pokemon por tipo
   */
  getPokemonByType(type: PokemonTypeName, params?: PaginationParams): Promise<PokemonListResponse>;
}

// ============================================================================
// API Response Helpers
// ============================================================================

/**
 * Resultado de operação da API
 */
export interface PokemonApiResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  code?: PokemonErrorCode;
}

/**
 * Resultado de busca
 */
export interface PokemonSearchResult {
  pokemon: Pokemon[];
  total: number;
  hasMore: boolean;
  nextOffset?: number;
}

/**
 * Resultado de busca por tipo
 */
export interface PokemonByTypeResult {
  pokemon: Pokemon[];
  type: PokemonTypeName;
  total: number;
  hasMore: boolean;
}
