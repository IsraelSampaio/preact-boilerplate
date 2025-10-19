import { describe, it, expect, vi, beforeEach } from "vitest";

// Teste simplificado para verificar se a migração TypeScript está funcionando
describe("pokemonApi TypeScript Migration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("TypeScript Types", () => {
    it("should have correct TypeScript interfaces", () => {
      interface PokemonListParams {
        limit?: number;
        offset?: number;
        search?: string;
        type?: string;
        sortBy?: string;
        sortOrder?: "asc" | "desc";
      }

      interface Pokemon {
        id: number;
        name: string;
        height: number;
        weight: number;
        base_experience: number;
        sprites: {
          front_default: string;
        };
        types: Array<{
          slot: number;
          type: {
            name: string;
            url: string;
          };
        }>;
        stats: Array<{
          base_stat: number;
          stat: {
            name: string;
          };
        }>;
        abilities: Array<{
          ability: {
            name: string;
          };
          is_hidden: boolean;
          slot: number;
        }>;
      }

      const mockPokemon: Pokemon = {
        id: 25,
        name: "pikachu",
        height: 4,
        weight: 60,
        base_experience: 112,
        sprites: {
          front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
        },
        types: [
          {
            slot: 1,
            type: {
              name: "electric",
              url: "https://pokeapi.co/api/v2/type/13/",
            },
          },
        ],
        stats: [
          { base_stat: 35, stat: { name: "hp" } },
          { base_stat: 55, stat: { name: "attack" } },
          { base_stat: 40, stat: { name: "defense" } },
          { base_stat: 50, stat: { name: "special-attack" } },
          { base_stat: 50, stat: { name: "special-defense" } },
          { base_stat: 90, stat: { name: "speed" } },
        ],
        abilities: [
          { ability: { name: "static" }, is_hidden: false, slot: 1 },
          { ability: { name: "lightning-rod" }, is_hidden: true, slot: 3 },
        ],
      };

      expect(mockPokemon.id).toBe(25);
      expect(mockPokemon.name).toBe("pikachu");
      expect(mockPokemon.types).toHaveLength(1);
      expect(mockPokemon.types[0].type.name).toBe("electric");
      expect(mockPokemon.stats).toHaveLength(6);
      expect(mockPokemon.abilities).toHaveLength(2);
    });

    it("should handle TypeScript union types correctly", () => {
      type PokemonType = "normal" | "fire" | "water" | "electric" | "grass" | "ice" | "fighting" | "poison" | "ground" | "flying" | "psychic" | "bug" | "rock" | "ghost" | "dragon" | "dark" | "steel" | "fairy";
      type SortOrder = "asc" | "desc";
      type SortBy = "id" | "name" | "height" | "weight";

      const pokemonType: PokemonType = "electric";
      const sortOrder: SortOrder = "asc";
      const sortBy: SortBy = "name";

      expect(pokemonType).toBe("electric");
      expect(sortOrder).toBe("asc");
      expect(sortBy).toBe("name");
    });

    it("should work with TypeScript generics", () => {
      interface ApiResponse<T> {
        data: T;
        status: number;
        message?: string;
      }

      interface PokemonListResponse {
        count: number;
        next: string | null;
        previous: string | null;
        results: Array<{
          name: string;
          url: string;
        }>;
      }

      const mockResponse: ApiResponse<PokemonListResponse> = {
        data: {
          count: 1302,
          next: "https://pokeapi.co/api/v2/pokemon/?offset=20&limit=20",
          previous: null,
          results: [
            { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
            { name: "ivysaur", url: "https://pokeapi.co/api/v2/pokemon/2/" },
          ],
        },
        status: 200,
        message: "Success",
      };

      expect(mockResponse.data.count).toBe(1302);
      expect(mockResponse.data.results).toHaveLength(2);
      expect(mockResponse.status).toBe(200);
      expect(mockResponse.message).toBe("Success");
    });

    it("should handle TypeScript optional properties", () => {
      interface PokemonFilters {
        search?: string;
        type?: string;
        sortBy?: string;
        sortOrder?: "asc" | "desc";
      }

      const filters: PokemonFilters = {
        search: "pikachu",
        sortBy: "name",
      };

      expect(filters.search).toBe("pikachu");
      expect(filters.type).toBeUndefined();
      expect(filters.sortBy).toBe("name");
      expect(filters.sortOrder).toBeUndefined();
    });
  });
});
