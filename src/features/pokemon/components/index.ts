// Exporta componentes containers (hook pattern - principais)
export { PokemonCardContainer as PokemonCard } from "./containers/PokemonCardContainer";

// Exporta componentes de apresentação para uso direto quando necessário
export { PokemonCardPresentation } from "./presentations/PokemonCardPresentation";

// Re-exporta componentes existentes que ainda não foram refatorados
export { PokemonFilters } from "./PokemonFilters";
export { PokemonList } from "./PokemonList";
