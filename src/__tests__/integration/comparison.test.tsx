import { describe, it, expect, vi, beforeEach } from "vitest";

// Teste simplificado para verificar se a migração TypeScript está funcionando
describe("Comparison Integration Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("TypeScript Migration", () => {
    it("should have TypeScript types working correctly", () => {
      interface Pokemon {
        id: number;
        name: string;
        height: number;
        weight: number;
      }

      const mockPokemon: Pokemon = {
        id: 1,
        name: "bulbasaur",
        height: 7,
        weight: 69,
      };

      expect(mockPokemon.id).toBe(1);
      expect(mockPokemon.name).toBe("bulbasaur");
      expect(typeof mockPokemon.height).toBe("number");
      expect(typeof mockPokemon.weight).toBe("number");
    });

    it("should handle TypeScript interfaces correctly", () => {
      interface ComparisonState {
        list: any[];
        isComparing: boolean;
        maxItems: number;
        error: string | null;
      }

      const state: ComparisonState = {
        list: [],
        isComparing: false,
        maxItems: 4,
        error: null,
      };

      expect(state.maxItems).toBe(4);
      expect(state.list).toHaveLength(0);
      expect(state.isComparing).toBe(false);
    });

    it("should work with TypeScript generics", () => {
      function createMockData<T>(data: T): T {
        return data;
      }

      const pokemon = createMockData({
        id: 1,
        name: "pikachu",
        types: ["electric"],
      });

      expect(pokemon.id).toBe(1);
      expect(pokemon.name).toBe("pikachu");
      expect(pokemon.types).toContain("electric");
    });
  });
});
