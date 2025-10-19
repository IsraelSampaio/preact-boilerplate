/**
 * Tipos de componentes para PokemonList
 */

import type { FunctionalComponent } from "preact";
import type { PokemonListItem } from "../domain/pokemon";
import type { PokemonFilters, Pagination } from "../domain/filters";
import type { PokemonErrorCode } from "../api/pokemon";

// ============================================================================
// PokemonList Props
// ============================================================================

/**
 * Props do componente PokemonList
 */
export interface PokemonListProps {
  /**
   * Lista de Pokemon para exibir
   */
  pokemonList: PokemonListItem[];

  /**
   * Status de carregamento
   */
  isLoading?: boolean;

  /**
   * Erro atual
   */
  error?: string | null;

  /**
   * Código do erro
   */
  errorCode?: PokemonErrorCode | null;

  /**
   * Filtros atuais
   */
  filters?: PokemonFilters;

  /**
   * Informações de paginação
   */
  pagination?: Pagination;

  /**
   * Número de itens por página
   */
  itemsPerPage?: number;

  /**
   * Se deve mostrar paginação
   */
  showPagination?: boolean;

  /**
   * Se deve mostrar filtros
   */
  showFilters?: boolean;

  /**
   * Se deve mostrar contador de resultados
   */
  showResultsCount?: boolean;

  /**
   * Se deve mostrar mensagem de "nenhum resultado"
   */
  showEmptyMessage?: boolean;

  /**
   * Layout da lista
   */
  layout?: "grid" | "list" | "masonry";

  /**
   * Número de colunas no grid
   */
  columns?: number;

  /**
   * Tamanho dos cards
   */
  cardSize?: "small" | "medium" | "large";

  /**
   * Variante dos cards
   */
  cardVariant?: "default" | "compact" | "detailed";

  /**
   * Se deve mostrar botões de ação nos cards
   */
  showCardActions?: boolean;

  /**
   * Callback chamado quando a página muda
   */
  onPageChange?: (page: number) => void;

  /**
   * Callback chamado quando um Pokemon é clicado
   */
  onPokemonClick?: (pokemon: PokemonListItem) => void;

  /**
   * Callback chamado quando os filtros mudam
   */
  onFiltersChange?: (filters: PokemonFilters) => void;

  /**
   * Callback chamado quando o layout muda
   */
  onLayoutChange?: (layout: "grid" | "list" | "masonry") => void;

  /**
   * Classes CSS customizadas
   */
  className?: string;

  /**
   * Estilo customizado
   */
  style?: React.CSSProperties;
}

/**
 * Props do componente PokemonListPresentation
 */
export interface PokemonListPresentationProps {
  // Dados
  pokemonList: PokemonListItem[];
  isLoading: boolean;
  error: string | null;
  errorCode: PokemonErrorCode | null;
  filters: PokemonFilters;
  pagination: Pagination;

  // Configurações de exibição
  showPagination: boolean;
  showFilters: boolean;
  showResultsCount: boolean;
  showEmptyMessage: boolean;
  showCardActions: boolean;
  layout: "grid" | "list" | "masonry";
  columns: number;
  cardSize: "small" | "medium" | "large";
  cardVariant: "default" | "compact" | "detailed";

  // Callbacks
  onPageChange: (page: number) => void;
  onPokemonClick: (pokemon: PokemonListItem) => void;
  onFiltersChange: (filters: PokemonFilters) => void;
  onLayoutChange: (layout: "grid" | "list" | "masonry") => void;

  // Estilo
  className?: string;
  style?: React.CSSProperties;
}

// ============================================================================
// PokemonList Events
// ============================================================================

/**
 * Eventos do PokemonList
 */
export interface PokemonListEvents {
  /**
   * Disparado quando a página muda
   */
  onPageChange: (page: number) => void;

  /**
   * Disparado quando um Pokemon é clicado
   */
  onPokemonClick: (pokemon: PokemonListItem) => void;

  /**
   * Disparado quando os filtros mudam
   */
  onFiltersChange: (filters: PokemonFilters) => void;

  /**
   * Disparado quando o layout muda
   */
  onLayoutChange: (layout: "grid" | "list" | "masonry") => void;

  /**
   * Disparado quando a lista é recarregada
   */
  onReload?: () => void;

  /**
   * Disparado quando há erro
   */
  onError?: (error: string, code: PokemonErrorCode) => void;
}

// ============================================================================
// PokemonList State
// ============================================================================

/**
 * Estado interno do PokemonList
 */
export interface PokemonListState {
  currentPage: number;
  selectedLayout: "grid" | "list" | "masonry";
  selectedColumns: number;
  selectedCardSize: "small" | "medium" | "large";
  selectedCardVariant: "default" | "compact" | "detailed";
  isFilterPanelOpen: boolean;
  isLayoutPanelOpen: boolean;
}

// ============================================================================
// PokemonList Layout Types
// ============================================================================

/**
 * Configurações de layout
 */
export interface PokemonListLayoutConfig {
  grid: {
    columns: number;
    spacing: number;
    breakpoints: {
      xs: number;
      sm: number;
      md: number;
      lg: number;
      xl: number;
    };
  };
  list: {
    spacing: number;
    itemHeight: number;
    showDividers: boolean;
  };
  masonry: {
    columns: number;
    spacing: number;
    itemMinHeight: number;
  };
}

/**
 * Configurações padrão de layout
 */
export const POKEMON_LIST_LAYOUT_CONFIG: PokemonListLayoutConfig = {
  grid: {
    columns: 4,
    spacing: 2,
    breakpoints: {
      xs: 1,
      sm: 2,
      md: 3,
      lg: 4,
      xl: 5,
    },
  },
  list: {
    spacing: 1,
    itemHeight: 100,
    showDividers: true,
  },
  masonry: {
    columns: 3,
    spacing: 2,
    itemMinHeight: 200,
  },
};

// ============================================================================
// PokemonList Component Types
// ============================================================================

/**
 * Tipo do componente PokemonList
 */
export type PokemonListComponent = FunctionalComponent<PokemonListProps>;

/**
 * Tipo do componente PokemonListPresentation
 */
export type PokemonListPresentationComponent = FunctionalComponent<PokemonListPresentationProps>;

// ============================================================================
// PokemonList Hook Types
// ============================================================================

/**
 * Retorno do hook usePokemonList
 */
export interface UsePokemonListReturn {
  // Estado
  state: PokemonListState;

  // Ações
  setCurrentPage: (page: number) => void;
  setLayout: (layout: "grid" | "list" | "masonry") => void;
  setColumns: (columns: number) => void;
  setCardSize: (size: "small" | "medium" | "large") => void;
  setCardVariant: (variant: "default" | "compact" | "detailed") => void;
  toggleFilterPanel: () => void;
  toggleLayoutPanel: () => void;

  // Computed
  displayedPokemon: PokemonListItem[];
  totalPages: number;
  hasResults: boolean;
  isEmpty: boolean;
  canGoNext: boolean;
  canGoPrevious: boolean;

  // Handlers
  handlePageChange: (page: number) => void;
  handlePokemonClick: (pokemon: PokemonListItem) => void;
  handleFiltersChange: (filters: PokemonFilters) => void;
  handleLayoutChange: (layout: "grid" | "list" | "masonry") => void;
  handleReload: () => void;
}

// ============================================================================
// PokemonList Utility Types
// ============================================================================

/**
 * Configuração de exibição da lista
 */
export interface PokemonListDisplayConfig {
  showHeader: boolean;
  showFilters: boolean;
  showPagination: boolean;
  showResultsCount: boolean;
  showEmptyMessage: boolean;
  showLoadingMessage: boolean;
  showErrorMessage: boolean;
  showLayoutControls: boolean;
  showCardActions: boolean;
}

/**
 * Configuração de interação da lista
 */
export interface PokemonListInteractionConfig {
  clickable: boolean;
  selectable: boolean;
  draggable: boolean;
  keyboardNavigable: boolean;
  infiniteScroll: boolean;
  virtualScrolling: boolean;
}

/**
 * Configuração de performance da lista
 */
export interface PokemonListPerformanceConfig {
  virtualScrolling: boolean;
  lazyLoading: boolean;
  imageLazyLoading: boolean;
  debounceSearch: boolean;
  debounceDelay: number;
  maxItemsPerPage: number;
  cacheSize: number;
}
