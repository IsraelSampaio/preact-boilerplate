/**
 * DTOs do Redux para a feature Pokemon
 * Contém DTOs para gerenciamento de estado relacionado aos Pokémon
 */

// Re-exporta DTOs de API necessários
import { PokemonDTO, PokemonListItemDTO } from "../api/index";

interface PokemonStateData {
  list?: any[];
  selected?: any;
  filters?: any;
  isLoading?: boolean;
  error?: string | null;
  pagination?: any;
  favorites?: any[];
  searchHistory?: string[];
}

interface PokemonFiltersData {
  search?: string;
  type?: string;
  sortBy?: string;
  sortOrder?: string;
  generation?: string;
  rarity?: string;
  minHeight?: number | null;
  maxHeight?: number | null;
  minWeight?: number | null;
  maxWeight?: number | null;
}

interface PaginationData {
  currentPage?: number;
  totalPages?: number;
  hasNext?: boolean;
  hasPrevious?: boolean;
  itemsPerPage?: number;
  totalItems?: number;
}

/**
 * DTO para estado do Pokemon no Redux
 */
export class PokemonStateDTO {
  list: PokemonListItemDTO[];
  selected: PokemonDTO | null;
  filters: PokemonFiltersDTO;
  isLoading: boolean;
  error: string | null;
  pagination: PaginationDTO;
  favorites: PokemonDTO[];
  searchHistory: string[];

  constructor(data: PokemonStateData = {}) {
    this.list = (data.list || []).map((item) => new PokemonListItemDTO(item));
    this.selected = data.selected ? new PokemonDTO(data.selected) : null;
    this.filters = new PokemonFiltersDTO(data.filters || {});
    this.isLoading = data.isLoading || false;
    this.error = data.error || null;
    this.pagination = new PaginationDTO(data.pagination || {});
    this.favorites = (data.favorites || []).map((item) => new PokemonDTO(item));
    this.searchHistory = data.searchHistory || [];
  }

  /**
   * Obtém lista filtrada de Pokémon
   * @returns Array<PokemonListItemDTO>
   */
  getFilteredList(): PokemonListItemDTO[] {
    let filtered = [...this.list];

    // Aplicar filtro de busca
    if (this.filters.search) {
      const searchTerm = this.filters.search.toLowerCase();
      filtered = filtered.filter((pokemon) =>
        pokemon.name.toLowerCase().includes(searchTerm),
      );
    }

    // Aplicar filtro de tipo
    if (this.filters.type) {
      filtered = filtered.filter(
        (pokemon) => pokemon.getPrimaryType() === this.filters.type,
      );
    }

    // Aplicar ordenação
    filtered.sort((a, b) => {
      const order = this.filters.sortOrder === "desc" ? -1 : 1;
      const aValue = (a as any)[this.filters.sortBy] || "";
      const bValue = (b as any)[this.filters.sortBy] || "";

      if (typeof aValue === "string" && typeof bValue === "string") {
        return aValue.localeCompare(bValue) * order;
      }

      return (Number(aValue) - Number(bValue)) * order;
    });

    return filtered;
  }

  /**
   * Verifica se o Pokémon está nos favoritos
   * @param pokemonId
   * @returns boolean
   */
  isFavorite(pokemonId: number): boolean {
    return this.favorites.some((fav) => fav.id === pokemonId);
  }

  /**
   * Converte para objeto simples
   * @returns Object
   */
  toPlainObject() {
    return {
      list: this.list.map((item) => item.toInternal()),
      selected: this.selected ? this.selected.toInternal() : null,
      filters: this.filters.toPlainObject(),
      isLoading: this.isLoading,
      error: this.error,
      pagination: this.pagination.toPlainObject(),
      favorites: this.favorites.map((item) => item.toInternal()),
      searchHistory: this.searchHistory,
    };
  }
}

/**
 * DTO para filtros de Pokémon
 */
export class PokemonFiltersDTO {
  search: string;
  type: string;
  sortBy: string;
  sortOrder: string;
  generation: string;
  rarity: string;
  minHeight: number | null;
  maxHeight: number | null;
  minWeight: number | null;
  maxWeight: number | null;

  constructor(data: PokemonFiltersData = {}) {
    this.search = data.search || "";
    this.type = data.type || "";
    this.sortBy = data.sortBy || "name";
    this.sortOrder = data.sortOrder || "asc";
    this.generation = data.generation || "";
    this.rarity = data.rarity || "";
    this.minHeight = data.minHeight || null;
    this.maxHeight = data.maxHeight || null;
    this.minWeight = data.minWeight || null;
    this.maxWeight = data.maxWeight || null;
  }

  /**
   * Verifica se há filtros ativos
   * @returns boolean
   */
  hasActiveFilters(): boolean {
    return !!(
      this.search ||
      this.type ||
      this.generation ||
      this.rarity ||
      this.minHeight ||
      this.maxHeight ||
      this.minWeight ||
      this.maxWeight
    );
  }

  /**
   * Limpa todos os filtros
   */
  clear(): void {
    this.search = "";
    this.type = "";
    this.generation = "";
    this.rarity = "";
    this.minHeight = null;
    this.maxHeight = null;
    this.minWeight = null;
    this.maxWeight = null;
    this.sortBy = "name";
    this.sortOrder = "asc";
  }

  /**
   * Converte para objeto simples
   * @returns Object
   */
  toPlainObject() {
    return {
      search: this.search,
      type: this.type,
      sortBy: this.sortBy,
      sortOrder: this.sortOrder,
      generation: this.generation,
      rarity: this.rarity,
      minHeight: this.minHeight,
      maxHeight: this.maxHeight,
      minWeight: this.minWeight,
      maxWeight: this.maxWeight,
    };
  }
}

/**
 * DTO para paginação
 */
export class PaginationDTO {
  currentPage: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
  itemsPerPage: number;
  totalItems: number;

  constructor(data: PaginationData = {}) {
    this.currentPage = data.currentPage || 1;
    this.totalPages = data.totalPages || 1;
    this.hasNext = data.hasNext || false;
    this.hasPrevious = data.hasPrevious || false;
    this.itemsPerPage = data.itemsPerPage || 20;
    this.totalItems = data.totalItems || 0;
  }

  /**
   * Calcula o offset baseado na página atual
   * @returns number
   */
  getOffset(): number {
    return (this.currentPage - 1) * this.itemsPerPage;
  }

  /**
   * Verifica se é possível ir para próxima página
   * @returns boolean
   */
  canGoNext(): boolean {
    return this.hasNext && this.currentPage < this.totalPages;
  }

  /**
   * Verifica se é possível ir para página anterior
   * @returns boolean
   */
  canGoPrevious(): boolean {
    return this.hasPrevious && this.currentPage > 1;
  }

  /**
   * Obtém informações da página atual
   * @returns Object
   */
  getPageInfo() {
    const startItem = this.getOffset() + 1;
    const endItem = Math.min(
      startItem + this.itemsPerPage - 1,
      this.totalItems,
    );

    return {
      startItem,
      endItem,
      totalItems: this.totalItems,
      currentPage: this.currentPage,
      totalPages: this.totalPages,
    };
  }

  /**
   * Converte para objeto simples
   * @returns Object
   */
  toPlainObject() {
    return {
      currentPage: this.currentPage,
      totalPages: this.totalPages,
      hasNext: this.hasNext,
      hasPrevious: this.hasPrevious,
      itemsPerPage: this.itemsPerPage,
      totalItems: this.totalItems,
    };
  }
}

// Re-exporta DTOs necessários
export { PokemonDTO, PokemonListItemDTO };
