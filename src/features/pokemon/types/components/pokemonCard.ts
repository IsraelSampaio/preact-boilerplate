/**
 * Tipos de componentes para PokemonCard
 */

import type { FunctionalComponent } from "preact";
import type { Pokemon, PokemonListItem } from "../domain/pokemon";

// ============================================================================
// PokemonCard Props
// ============================================================================

/**
 * Props do componente PokemonCard
 */
export interface PokemonCardProps {
  /**
   * Pokemon a ser exibido
   */
  pokemon: Pokemon | PokemonListItem | null;

  /**
   * Se o card é clicável
   */
  clickable?: boolean;

  /**
   * Callback chamado quando o card é clicado
   */
  onClick?: (pokemon: Pokemon | PokemonListItem) => void;

  /**
   * Se deve mostrar botão de favorito
   */
  showFavoriteButton?: boolean;

  /**
   * Se deve mostrar botão de comparação
   */
  showComparisonButton?: boolean;

  /**
   * Se deve mostrar informações detalhadas
   */
  showDetails?: boolean;

  /**
   * Se deve mostrar tipos
   */
  showTypes?: boolean;

  /**
   * Se deve mostrar estatísticas básicas
   */
  showStats?: boolean;

  /**
   * Tamanho do card
   */
  size?: "small" | "medium" | "large";

  /**
   * Variante do card
   */
  variant?: "default" | "compact" | "detailed";

  /**
   * Classes CSS customizadas
   */
  className?: string;

  /**
   * Estilo customizado
   */
  style?: React.CSSProperties;

  /**
   * Se está carregando
   */
  loading?: boolean;

  /**
   * Se está desabilitado
   */
  disabled?: boolean;
}

/**
 * Props do componente PokemonCardPresentation
 */
export interface PokemonCardPresentationProps {
  // Dados do Pokemon
  pokemon: Pokemon | PokemonListItem | null;

  // Estado
  isFavorite: boolean;
  isInComparison: boolean;
  loading: boolean;
  disabled: boolean;

  // Configurações de exibição
  clickable: boolean;
  showFavoriteButton: boolean;
  showComparisonButton: boolean;
  showDetails: boolean;
  showTypes: boolean;
  showStats: boolean;
  size: "small" | "medium" | "large";
  variant: "default" | "compact" | "detailed";

  // Callbacks
  onCardClick: (pokemon: Pokemon | PokemonListItem) => void;
  onFavoriteClick: (pokemon: Pokemon | PokemonListItem) => void;
  onComparisonClick: (pokemon: Pokemon | PokemonListItem) => void;

  // Estilo
  className?: string;
  style?: React.CSSProperties;
}

// ============================================================================
// PokemonCard Events
// ============================================================================

/**
 * Eventos do PokemonCard
 */
export interface PokemonCardEvents {
  /**
   * Disparado quando o card é clicado
   */
  onCardClick: (pokemon: Pokemon | PokemonListItem) => void;

  /**
   * Disparado quando o botão de favorito é clicado
   */
  onFavoriteClick: (pokemon: Pokemon | PokemonListItem) => void;

  /**
   * Disparado quando o botão de comparação é clicado
   */
  onComparisonClick: (pokemon: Pokemon | PokemonListItem) => void;

  /**
   * Disparado quando o Pokemon é adicionado aos favoritos
   */
  onAddToFavorites?: (pokemon: Pokemon | PokemonListItem) => void;

  /**
   * Disparado quando o Pokemon é removido dos favoritos
   */
  onRemoveFromFavorites?: (pokemon: Pokemon | PokemonListItem) => void;

  /**
   * Disparado quando o Pokemon é adicionado à comparação
   */
  onAddToComparison?: (pokemon: Pokemon | PokemonListItem) => void;

  /**
   * Disparado quando o Pokemon é removido da comparação
   */
  onRemoveFromComparison?: (pokemon: Pokemon | PokemonListItem) => void;
}

// ============================================================================
// PokemonCard State
// ============================================================================

/**
 * Estado interno do PokemonCard
 */
export interface PokemonCardState {
  isHovered: boolean;
  isPressed: boolean;
  imageLoaded: boolean;
  imageError: boolean;
}

// ============================================================================
// PokemonCard Variants
// ============================================================================

/**
 * Configurações de variantes do card
 */
export interface PokemonCardVariant {
  size: {
    width: number;
    height: number;
    imageHeight: number;
  };
  showElements: {
    name: boolean;
    types: boolean;
    stats: boolean;
    abilities: boolean;
    description: boolean;
  };
  layout: "vertical" | "horizontal";
}

/**
 * Configurações das variantes
 */
export const POKEMON_CARD_VARIANTS: Record<string, PokemonCardVariant> = {
  small: {
    size: { width: 200, height: 250, imageHeight: 120 },
    showElements: { name: true, types: true, stats: false, abilities: false, description: false },
    layout: "vertical",
  },
  medium: {
    size: { width: 280, height: 320, imageHeight: 160 },
    showElements: { name: true, types: true, stats: true, abilities: false, description: false },
    layout: "vertical",
  },
  large: {
    size: { width: 350, height: 400, imageHeight: 200 },
    showElements: { name: true, types: true, stats: true, abilities: true, description: true },
    layout: "vertical",
  },
  compact: {
    size: { width: 300, height: 100, imageHeight: 80 },
    showElements: { name: true, types: true, stats: false, abilities: false, description: false },
    layout: "horizontal",
  },
  detailed: {
    size: { width: 400, height: 500, imageHeight: 250 },
    showElements: { name: true, types: true, stats: true, abilities: true, description: true },
    layout: "vertical",
  },
};

// ============================================================================
// PokemonCard Component Types
// ============================================================================

/**
 * Tipo do componente PokemonCard
 */
export type PokemonCardComponent = FunctionalComponent<PokemonCardProps>;

/**
 * Tipo do componente PokemonCardPresentation
 */
export type PokemonCardPresentationComponent = FunctionalComponent<PokemonCardPresentationProps>;

// ============================================================================
// PokemonCard Hook Types
// ============================================================================

/**
 * Retorno do hook usePokemonCard
 */
export interface UsePokemonCardReturn {
  // Estado
  state: PokemonCardState;

  // Ações
  setHovered: (hovered: boolean) => void;
  setPressed: (pressed: boolean) => void;
  setImageLoaded: (loaded: boolean) => void;
  setImageError: (error: boolean) => void;

  // Computed
  isFavorite: boolean;
  isInComparison: boolean;
  canAddToComparison: boolean;
  imageUrl: string;
  shinyImageUrl: string;

  // Handlers
  handleCardClick: () => void;
  handleFavoriteClick: () => void;
  handleComparisonClick: () => void;
  handleImageLoad: () => void;
  handleImageError: () => void;
}

// ============================================================================
// PokemonCard Utility Types
// ============================================================================

/**
 * Configuração de exibição do card
 */
export interface PokemonCardDisplayConfig {
  showImage: boolean;
  showName: boolean;
  showId: boolean;
  showTypes: boolean;
  showStats: boolean;
  showAbilities: boolean;
  showDescription: boolean;
  showFavoriteButton: boolean;
  showComparisonButton: boolean;
  showShinyToggle: boolean;
}

/**
 * Configuração de interação do card
 */
export interface PokemonCardInteractionConfig {
  clickable: boolean;
  hoverable: boolean;
  selectable: boolean;
  draggable: boolean;
  keyboardNavigable: boolean;
}

/**
 * Configuração de animação do card
 */
export interface PokemonCardAnimationConfig {
  hoverScale: number;
  pressScale: number;
  transitionDuration: number;
  imageTransitionDuration: number;
  typeTransitionDuration: number;
}
