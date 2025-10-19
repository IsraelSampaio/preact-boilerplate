/**
 * Serviço de API para Pokemon usando GraphQL
 */

import { graphqlClient, gql } from "@shared/services";
import type {
  PokemonApiService,
  PokemonListParams,
  PokemonListResponse,
  Pokemon,
  PokemonId,
  PokemonTypesResponse,
  PokemonListQueryResponse,
  PokemonByIdQueryResponse,
  PokemonByNameQueryResponse,
  PokemonTypesQueryResponse,
} from "../types";

// ============================================================================
// GraphQL Queries & Mutations
// ============================================================================

const POKEMON_LIST_QUERY = gql`
  query PokemonList($limit: Int, $offset: Int, $where: pokemon_v2_pokemon_bool_exp, $order_by: [pokemon_v2_pokemon_order_by!]) {
    pokemon_v2_pokemon(limit: $limit, offset: $offset, where: $where, order_by: $order_by) {
      id
      name
      height
      weight
      base_experience
      order
      is_default
      pokemon_v2_pokemontypes {
        slot
        pokemon_v2_type {
          name
          id
        }
      }
      pokemon_v2_pokemonstats {
        base_stat
        effort
        pokemon_v2_stat {
          name
          id
        }
      }
      pokemon_v2_pokemonabilities {
        is_hidden
        slot
        pokemon_v2_ability {
          name
          id
        }
      }
      pokemon_v2_pokemonsprites {
        sprites
      }
    }
    pokemon_v2_pokemon_aggregate(where: $where) {
      aggregate {
        count
      }
    }
  }
`;

const POKEMON_BY_ID_QUERY = gql`
  query PokemonById($id: Int!) {
    pokemon_v2_pokemon_by_pk(id: $id) {
      id
      name
      height
      weight
      base_experience
      order
      is_default
      pokemon_v2_pokemontypes {
        slot
        pokemon_v2_type {
          name
          id
        }
      }
      pokemon_v2_pokemonstats {
        base_stat
        effort
        pokemon_v2_stat {
          name
          id
        }
      }
      pokemon_v2_pokemonabilities {
        is_hidden
        slot
        pokemon_v2_ability {
          name
          id
        }
      }
      pokemon_v2_pokemonsprites {
        sprites
      }
    }
  }
`;

const POKEMON_BY_NAME_QUERY = gql`
  query PokemonByName($name: String!) {
    pokemon_v2_pokemon(where: { name: { _eq: $name } }) {
      id
      name
      height
      weight
      base_experience
      order
      is_default
      pokemon_v2_pokemontypes {
        slot
        pokemon_v2_type {
          name
          id
        }
      }
      pokemon_v2_pokemonstats {
        base_stat
        effort
        pokemon_v2_stat {
          name
          id
        }
      }
      pokemon_v2_pokemonabilities {
        is_hidden
        slot
        pokemon_v2_ability {
          name
          id
        }
      }
      pokemon_v2_pokemonsprites {
        sprites
      }
    }
  }
`;

const POKEMON_TYPES_QUERY = gql`
  query PokemonTypes($limit: Int, $offset: Int) {
    pokemon_v2_type(limit: $limit, offset: $offset) {
      id
      name
    }
    pokemon_v2_type_aggregate {
      aggregate {
        count
      }
    }
  }
`;

// ============================================================================
// Pokemon API Service Implementation
// ============================================================================

/**
 * Implementação do serviço de API de Pokemon
 */
class PokemonApiServiceImpl implements PokemonApiService {
  /**
   * Busca lista de Pokemon
   */
  async getPokemonList(params: PokemonListParams = {}): Promise<PokemonListResponse> {
    try {
      const response = await graphqlClient.query<PokemonListQueryResponse>(POKEMON_LIST_QUERY, {
        limit: params.limit || 20,
        offset: params.offset || 0,
        where: this.buildWhereClause(params),
        order_by: this.buildOrderByClause(params),
      });

      const pokemonList = response.pokemon_v2_pokemon.map(this.transformPokemonFromGraphQL);
      const totalCount = response.pokemon_v2_pokemon_aggregate.aggregate.count;

      return {
        count: totalCount,
        next: this.buildNextUrl(params, totalCount),
        previous: this.buildPreviousUrl(params),
        results: pokemonList as any,
      };
    } catch (error) {
      console.error("Get Pokemon list error:", error);
      throw error;
    }
  }

  /**
   * Busca Pokemon por ID
   */
  async getPokemonById(id: PokemonId): Promise<Pokemon> {
    try {
      const response = await graphqlClient.query<PokemonByIdQueryResponse>(POKEMON_BY_ID_QUERY, {
        id: Number(id),
      });

      if (!response.pokemon_v2_pokemon_by_pk) {
        throw new Error(`Pokemon with ID ${id} not found`);
      }

      return this.transformPokemonFromGraphQL(response.pokemon_v2_pokemon_by_pk);
    } catch (error) {
      console.error("Get Pokemon by ID error:", error);
      throw error;
    }
  }

  /**
   * Busca Pokemon por nome
   */
  async getPokemonByName(name: string): Promise<Pokemon> {
    try {
      const response = await graphqlClient.query<PokemonByNameQueryResponse>(POKEMON_BY_NAME_QUERY, {
        name: name.toLowerCase(),
      });

      if (!response.pokemon_v2_pokemon || response.pokemon_v2_pokemon.length === 0) {
        throw new Error(`Pokemon with name ${name} not found`);
      }

      return this.transformPokemonFromGraphQL(response.pokemon_v2_pokemon[0]);
    } catch (error) {
      console.error("Get Pokemon by name error:", error);
      throw error;
    }
  }

  /**
   * Busca tipos de Pokemon
   */
  async getPokemonTypes(params: { limit?: number; offset?: number } = {}): Promise<PokemonTypesResponse> {
    try {
      const response = await graphqlClient.query<PokemonTypesQueryResponse>(POKEMON_TYPES_QUERY, {
        limit: params.limit || 20,
        offset: params.offset || 0,
      });

      const types = response.pokemon_v2_type.map(type => ({
        id: type.id,
        name: type.name,
        url: `https://pokeapi.co/api/v2/type/${type.id}/`,
      }));

      return {
        count: response.pokemon_v2_type_aggregate.aggregate.count,
        results: types,
      };
    } catch (error) {
      console.error("Get Pokemon types error:", error);
      throw error;
    }
  }

  /**
   * Busca Pokemon com filtros avançados
   */
  async searchPokemon(filters: PokemonListParams): Promise<PokemonListResponse> {
    return this.getPokemonList(filters);
  }

  /**
   * Busca múltiplos Pokemon por IDs
   */
  async getPokemonByIds(ids: PokemonId[]): Promise<Pokemon[]> {
    try {
      const promises = ids.map(id => this.getPokemonById(id));
      return Promise.all(promises);
    } catch (error) {
      console.error("Get Pokemon by IDs error:", error);
      throw error;
    }
  }

  /**
   * Busca Pokemon por tipo
   */
  async getPokemonByType(type: string, params: { limit?: number; offset?: number } = {}): Promise<PokemonListResponse> {
    try {
      const response = await graphqlClient.query<PokemonListQueryResponse>(POKEMON_LIST_QUERY, {
        limit: params.limit || 20,
        offset: params.offset || 0,
        where: {
          pokemon_v2_pokemontypes: {
            pokemon_v2_type: {
              name: { _eq: type }
            }
          }
        },
      });

      const pokemonList = response.pokemon_v2_pokemon.map(this.transformPokemonFromGraphQL);
      const totalCount = response.pokemon_v2_pokemon_aggregate.aggregate.count;

      return {
        count: totalCount,
        next: this.buildNextUrl(params, totalCount),
        previous: this.buildPreviousUrl(params),
        results: pokemonList as any,
      };
    } catch (error) {
      console.error("Get Pokemon by type error:", error);
      throw error;
    }
  }

  // ============================================================================
  // Helper Methods
  // ============================================================================

  /**
   * Constrói cláusula WHERE para GraphQL
   */
  private buildWhereClause(params: PokemonListParams): any {
    const where: any = {};

    if (params.search) {
      where.name = { _ilike: `%${params.search}%` };
    }

    if (params.type) {
      where.pokemon_v2_pokemontypes = {
        pokemon_v2_type: {
          name: { _eq: params.type }
        }
      };
    }

    return where;
  }

  /**
   * Constrói cláusula ORDER BY para GraphQL
   */
  private buildOrderByClause(params: PokemonListParams): any[] {
    const orderBy: any[] = [];

    if (params.sortBy) {
      const direction = params.sortOrder === "desc" ? "desc" : "asc";
      orderBy.push({ [params.sortBy]: direction });
    } else {
      orderBy.push({ id: "asc" });
    }

    return orderBy;
  }

  /**
   * Constrói URL para próxima página
   */
  private buildNextUrl(params: PokemonListParams, totalCount: number): string | null {
    const limit = params.limit || 20;
    const offset = params.offset || 0;

    if (offset + limit < totalCount) {
      return `?page=${Math.floor(offset / limit) + 2}&limit=${limit}`;
    }

    return null;
  }

  /**
   * Constrói URL para página anterior
   */
  private buildPreviousUrl(params: PokemonListParams): string | null {
    const limit = params.limit || 20;
    const offset = params.offset || 0;

    if (offset > 0) {
      return `?page=${Math.floor(offset / limit)}&limit=${limit}`;
    }

    return null;
  }

  /**
   * Transforma Pokemon do formato GraphQL para o formato interno
   */
  private transformPokemonFromGraphQL(graphqlPokemon: any): Pokemon {
    const sprites = this.parseSprites(graphqlPokemon.pokemon_v2_pokemonsprites?.[0]?.sprites);

    return {
      id: graphqlPokemon.id,
      name: graphqlPokemon.name,
      height: graphqlPokemon.height,
      weight: graphqlPokemon.weight,
      base_experience: graphqlPokemon.base_experience,
      order: graphqlPokemon.order,
      is_default: graphqlPokemon.is_default,
      sprites,
      types: graphqlPokemon.pokemon_v2_pokemontypes.map((typeSlot: any) => ({
        slot: typeSlot.slot,
        type: {
          name: typeSlot.pokemon_v2_type.name,
          url: `https://pokeapi.co/api/v2/type/${typeSlot.pokemon_v2_type.id}/`,
        },
      })),
      stats: graphqlPokemon.pokemon_v2_pokemonstats.map((statSlot: any) => ({
        base_stat: statSlot.base_stat,
        effort: statSlot.effort,
        stat: {
          name: statSlot.pokemon_v2_stat.name,
          url: `https://pokeapi.co/api/v2/stat/${statSlot.pokemon_v2_stat.id}/`,
        },
      })),
      abilities: graphqlPokemon.pokemon_v2_pokemonabilities.map((abilitySlot: any) => ({
        ability: {
          name: abilitySlot.pokemon_v2_ability.name,
          url: `https://pokeapi.co/api/v2/ability/${abilitySlot.pokemon_v2_ability.id}/`,
        },
        is_hidden: abilitySlot.is_hidden,
        slot: abilitySlot.slot,
      })),
      species: {
        name: graphqlPokemon.name,
        url: `https://pokeapi.co/api/v2/pokemon-species/${graphqlPokemon.id}/`,
      },
    };
  }

  /**
   * Parse sprites do formato GraphQL
   */
  private parseSprites(spritesJson?: string): any {
    if (!spritesJson) {
      return {
        front_default: "",
        front_shiny: "",
        back_default: "",
        back_shiny: "",
      };
    }

    try {
      const sprites = JSON.parse(spritesJson);
      return {
        front_default: sprites.front_default || "",
        front_shiny: sprites.front_shiny || "",
        back_default: sprites.back_default || "",
        back_shiny: sprites.back_shiny || "",
        other: sprites.other || {},
      };
    } catch (error) {
      console.error("Error parsing sprites:", error);
      return {
        front_default: "",
        front_shiny: "",
        back_default: "",
        back_shiny: "",
      };
    }
  }
}

// ============================================================================
// Export
// ============================================================================

/**
 * Instância do serviço de API de Pokemon
 */
export const pokemonApi = new PokemonApiServiceImpl();

/**
 * Função para criar uma nova instância do serviço
 */
export const createPokemonApi = (): PokemonApiService => {
  return new PokemonApiServiceImpl();
};
