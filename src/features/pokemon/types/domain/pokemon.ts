/**
 * Tipos de domínio para Pokemon
 */

import type { ID } from "@shared/types";

// ============================================================================
// Pokemon Types
// ============================================================================

/**
 * ID do Pokemon
 */
export type PokemonId = ID;

/**
 * Tipos de Pokemon
 */
export type PokemonTypeName =
  | "normal"
  | "fire"
  | "water"
  | "electric"
  | "grass"
  | "ice"
  | "fighting"
  | "poison"
  | "ground"
  | "flying"
  | "psychic"
  | "bug"
  | "rock"
  | "ghost"
  | "dragon"
  | "dark"
  | "steel"
  | "fairy";

/**
 * Nomes de estatísticas
 */
export type StatName =
  | "hp"
  | "attack"
  | "defense"
  | "special-attack"
  | "special-defense"
  | "speed";

/**
 * Interface para tipo de Pokemon
 */
export interface PokemonType {
  name: PokemonTypeName;
  url: string;
}

/**
 * Interface para slot de tipo
 */
export interface PokemonTypeSlot {
  slot: number;
  type: PokemonType;
}

/**
 * Interface para estatística
 */
export interface PokemonStat {
  name: StatName;
  url: string;
}

/**
 * Interface para slot de estatística
 */
export interface PokemonStatSlot {
  base_stat: number;
  effort: number;
  stat: PokemonStat;
}

/**
 * Interface para habilidade
 */
export interface PokemonAbility {
  name: string;
  url: string;
}

/**
 * Interface para slot de habilidade
 */
export interface PokemonAbilitySlot {
  ability: PokemonAbility;
  is_hidden: boolean;
  slot: number;
}

/**
 * Interface para sprites
 */
export interface PokemonSprites {
  front_default: string;
  front_shiny: string;
  back_default: string;
  back_shiny: string;
  other?: {
    "official-artwork"?: {
      front_default: string;
      front_shiny: string;
    };
    dream_world?: {
      front_default: string;
    };
    home?: {
      front_default: string;
      front_female?: string;
      front_shiny?: string;
      front_shiny_female?: string;
    };
  };
}

/**
 * Interface principal do Pokemon
 */
export interface Pokemon {
  id: PokemonId;
  name: string;
  height: number; // em decímetros
  weight: number; // em hectogramas
  base_experience: number;
  sprites: PokemonSprites;
  types: PokemonTypeSlot[];
  stats: PokemonStatSlot[];
  abilities: PokemonAbilitySlot[];
  order?: number;
  is_default?: boolean;
  species?: {
    name: string;
    url: string;
  };
}

/**
 * Interface para Pokemon da lista (versão simplificada)
 */
export interface PokemonListItem {
  id: PokemonId;
  name: string;
  url: string;
  imageUrl: string;
  height: number;
  weight: number;
  types: PokemonTypeSlot[];
  // Campos calculados
  heightInMeters: number;
  weightInKg: number;
  primaryType: PokemonTypeName;
}

/**
 * Interface para resposta da lista de Pokemon
 */
export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

/**
 * Interface para item de tipo
 */
export interface PokemonTypeItem {
  name: PokemonTypeName;
  url: string;
  id: PokemonId;
}

/**
 * Interface para resposta de tipos
 */
export interface PokemonTypesResponse {
  count: number;
  results: PokemonTypeItem[];
}

// ============================================================================
// Pokemon Utility Types
// ============================================================================

/**
 * Dados para criação de Pokemon (não usado na PokeAPI, mas útil para tipos)
 */
export type CreatePokemonData = Omit<Pokemon, "id">;

/**
 * Dados para atualização de Pokemon (não usado na PokeAPI, mas útil para tipos)
 */
export type UpdatePokemonData = Partial<Omit<Pokemon, "id">>;

/**
 * Pokemon com informações básicas
 */
export type PokemonBasic = Pick<Pokemon, "id" | "name" | "sprites">;

/**
 * Pokemon com estatísticas
 */
export type PokemonWithStats = Pick<Pokemon, "id" | "name" | "stats">;

/**
 * Pokemon com tipos
 */
export type PokemonWithTypes = Pick<Pokemon, "id" | "name" | "types">;

// ============================================================================
// Pokemon Helper Functions
// ============================================================================

/**
 * Converte altura de decímetros para metros
 */
export const getHeightInMeters = (height: number): number => {
  return height / 10;
};

/**
 * Converte peso de hectogramas para quilogramas
 */
export const getWeightInKg = (weight: number): number => {
  return weight / 10;
};

/**
 * Obtém o tipo primário do Pokemon
 */
export const getPrimaryType = (types: PokemonTypeSlot[]): PokemonTypeName => {
  return types.length > 0 ? types[0].type.name : "normal";
};

/**
 * Obtém todos os tipos do Pokemon
 */
export const getAllTypes = (types: PokemonTypeSlot[]): PokemonTypeName[] => {
  return types.map(slot => slot.type.name);
};

/**
 * Verifica se o Pokemon tem um tipo específico
 */
export const hasType = (types: PokemonTypeSlot[], typeName: PokemonTypeName): boolean => {
  return types.some(slot => slot.type.name === typeName);
};

/**
 * Obtém uma estatística específica do Pokemon
 */
export const getStat = (stats: PokemonStatSlot[], statName: StatName): number => {
  const stat = stats.find(s => s.stat.name === statName);
  return stat ? stat.base_stat : 0;
};

/**
 * Obtém todas as estatísticas do Pokemon como objeto
 */
export const getAllStats = (stats: PokemonStatSlot[]): Record<StatName, number> => {
  return stats.reduce((acc, stat) => {
    acc[stat.stat.name] = stat.base_stat;
    return acc;
  }, {} as Record<StatName, number>);
};

/**
 * Calcula o total de estatísticas base
 */
export const getTotalStats = (stats: PokemonStatSlot[]): number => {
  return stats.reduce((total, stat) => total + stat.base_stat, 0);
};

/**
 * Obtém a URL da imagem principal do Pokemon
 */
export const getMainImageUrl = (sprites: PokemonSprites): string => {
  return sprites.other?.["official-artwork"]?.front_default ||
         sprites.front_default ||
         "";
};

/**
 * Obtém a URL da imagem shiny do Pokemon
 */
export const getShinyImageUrl = (sprites: PokemonSprites): string => {
  return sprites.other?.["official-artwork"]?.front_shiny ||
         sprites.front_shiny ||
         "";
};

/**
 * Verifica se o Pokemon tem imagem disponível
 */
export const hasImage = (sprites: PokemonSprites): boolean => {
  return !!getMainImageUrl(sprites);
};

/**
 * Extrai o ID do Pokemon da URL
 */
export const extractIdFromUrl = (url: string): PokemonId | null => {
  const match = url.match(/\/(\d+)\/$/);
  return match ? parseInt(match[1], 10) : null;
};

/**
 * Gera URL da imagem do Pokemon baseada no ID
 */
export const generateImageUrl = (id: PokemonId): string => {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
};

/**
 * Gera URL da imagem shiny do Pokemon baseada no ID
 */
export const generateShinyImageUrl = (id: PokemonId): string => {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${id}.png`;
};
