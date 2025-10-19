/**
 * Tipos de domínio para filtros e paginação
 */

// ============================================================================
// Filter Types
// ============================================================================

/**
 * Tipos de ordenação
 */
export type SortBy = "id" | "name" | "height" | "weight" | "base_experience";

/**
 * Ordem de ordenação
 */
export type SortOrder = "asc" | "desc";

/**
 * Gerações de Pokemon
 */
export type PokemonGeneration =
  | "generation-i"
  | "generation-ii"
  | "generation-iii"
  | "generation-iv"
  | "generation-v"
  | "generation-vi"
  | "generation-vii"
  | "generation-viii"
  | "generation-ix";

/**
 * Raridade do Pokemon
 */
export type PokemonRarity = "common" | "uncommon" | "rare" | "legendary" | "mythical";

/**
 * Interface para filtros de Pokemon
 */
export interface PokemonFilters {
  search: string;
  type: string;
  sortBy: SortBy;
  sortOrder: SortOrder;
  generation?: PokemonGeneration;
  rarity?: PokemonRarity;
  minHeight?: number | null;
  maxHeight?: number | null;
  minWeight?: number | null;
  maxWeight?: number | null;
  minBaseExperience?: number | null;
  maxBaseExperience?: number | null;
}

/**
 * Estado inicial dos filtros
 */
export const initialPokemonFilters: PokemonFilters = {
  search: "",
  type: "",
  sortBy: "id",
  sortOrder: "asc",
  generation: undefined,
  rarity: undefined,
  minHeight: null,
  maxHeight: null,
  minWeight: null,
  maxWeight: null,
  minBaseExperience: null,
  maxBaseExperience: null,
};

// ============================================================================
// Pagination Types
// ============================================================================

/**
 * Interface para paginação
 */
export interface Pagination {
  currentPage: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
  itemsPerPage: number;
  totalItems: number;
}

/**
 * Estado inicial da paginação
 */
export const initialPagination: Pagination = {
  currentPage: 1,
  totalPages: 1,
  hasNext: false,
  hasPrevious: false,
  itemsPerPage: 20,
  totalItems: 0,
};

/**
 * Parâmetros de paginação para API
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
  offset?: number;
}

// ============================================================================
// Search Types
// ============================================================================

/**
 * Interface para histórico de busca
 */
export interface SearchHistoryItem {
  query: string;
  timestamp: string;
  resultsCount: number;
}

/**
 * Interface para sugestões de busca
 */
export interface SearchSuggestion {
  text: string;
  type: "pokemon" | "type" | "ability";
  id?: string | number;
}

// ============================================================================
// Filter Helper Functions
// ============================================================================

/**
 * Verifica se há filtros ativos
 */
export const hasActiveFilters = (filters: PokemonFilters): boolean => {
  return !!(
    filters.search ||
    filters.type ||
    filters.generation ||
    filters.rarity ||
    filters.minHeight ||
    filters.maxHeight ||
    filters.minWeight ||
    filters.maxWeight ||
    filters.minBaseExperience ||
    filters.maxBaseExperience
  );
};

/**
 * Limpa todos os filtros
 */
export const clearFilters = (): PokemonFilters => {
  return { ...initialPokemonFilters };
};

/**
 * Aplica filtros a uma lista de Pokemon
 */
export const applyFilters = <T extends { name: string; types: any[]; height: number; weight: number; base_experience?: number }>(
  items: T[],
  filters: PokemonFilters
): T[] => {
  let filtered = [...items];

  // Filtro de busca
  if (filters.search) {
    const searchTerm = filters.search.toLowerCase();
    filtered = filtered.filter(item =>
      item.name.toLowerCase().includes(searchTerm)
    );
  }

  // Filtro de tipo
  if (filters.type) {
    filtered = filtered.filter(item =>
      item.types.some((typeSlot: any) =>
        typeSlot.type.name === filters.type
      )
    );
  }

  // Filtro de altura
  if (filters.minHeight !== null) {
    filtered = filtered.filter(item => item.height >= filters.minHeight!);
  }
  if (filters.maxHeight !== null) {
    filtered = filtered.filter(item => item.height <= filters.maxHeight!);
  }

  // Filtro de peso
  if (filters.minWeight !== null) {
    filtered = filtered.filter(item => item.weight >= filters.minWeight!);
  }
  if (filters.maxWeight !== null) {
    filtered = filtered.filter(item => item.weight <= filters.maxWeight!);
  }

  // Filtro de experiência base
  if (filters.minBaseExperience !== null) {
    filtered = filtered.filter(item => item.base_experience !== undefined && item.base_experience >= filters.minBaseExperience!);
  }
  if (filters.maxBaseExperience !== null) {
    filtered = filtered.filter(item => item.base_experience !== undefined && item.base_experience <= filters.maxBaseExperience!);
  }

  return filtered;
};

/**
 * Aplica ordenação a uma lista de Pokemon
 */
export const applySorting = <T extends Record<string, any>>(
  items: T[],
  sortBy: SortBy,
  sortOrder: SortOrder
): T[] => {
  return [...items].sort((a, b) => {
    const aValue = a[sortBy];
    const bValue = b[sortBy];
    const order = sortOrder === "desc" ? -1 : 1;

    if (typeof aValue === "string" && typeof bValue === "string") {
      return aValue.localeCompare(bValue) * order;
    }

    if (typeof aValue === "number" && typeof bValue === "number") {
      return (aValue - bValue) * order;
    }

    return 0;
  });
};

// ============================================================================
// Pagination Helper Functions
// ============================================================================

/**
 * Calcula o offset baseado na página atual
 */
export const getOffset = (pagination: Pagination): number => {
  return (pagination.currentPage - 1) * pagination.itemsPerPage;
};

/**
 * Verifica se é possível ir para próxima página
 */
export const canGoNext = (pagination: Pagination): boolean => {
  return pagination.hasNext && pagination.currentPage < pagination.totalPages;
};

/**
 * Verifica se é possível ir para página anterior
 */
export const canGoPrevious = (pagination: Pagination): boolean => {
  return pagination.hasPrevious && pagination.currentPage > 1;
};

/**
 * Obtém informações da página atual
 */
export const getPageInfo = (pagination: Pagination) => {
  const startItem = getOffset(pagination) + 1;
  const endItem = Math.min(
    startItem + pagination.itemsPerPage - 1,
    pagination.totalItems
  );

  return {
    startItem,
    endItem,
    totalItems: pagination.totalItems,
    currentPage: pagination.currentPage,
    totalPages: pagination.totalPages,
  };
};

/**
 * Calcula o total de páginas
 */
export const calculateTotalPages = (totalItems: number, itemsPerPage: number): number => {
  return Math.ceil(totalItems / itemsPerPage);
};

/**
 * Cria parâmetros de paginação para API
 */
export const createPaginationParams = (pagination: Pagination): PaginationParams => {
  return {
    page: pagination.currentPage,
    limit: pagination.itemsPerPage,
    offset: getOffset(pagination),
  };
};
