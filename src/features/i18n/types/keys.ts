/**
 * Tipos para chaves de internacionalização (i18n)
 * Gerados automaticamente baseados nos arquivos de tradução
 */

// ============================================================================
// App Keys
// ============================================================================

export interface AppKeys {
  name: string;
  description: string;
  loading: string;
  error: string;
  offline: string;
  online: string;
}

// ============================================================================
// Navigation Keys
// ============================================================================

export interface NavigationKeys {
  home: string;
  pokemon: string;
  favorites: string;
  comparison: string;
  settings: string;
  about: string;
}

// ============================================================================
// Actions Keys
// ============================================================================

export interface ActionsKeys {
  search: string;
  filter: string;
  sort: string;
  clear: string;
  save: string;
  cancel: string;
  confirm: string;
  delete: string;
  edit: string;
  back: string;
  next: string;
  previous: string;
  refresh: string;
  share: string;
  install: string;
  close: string;
}

// ============================================================================
// Home Keys
// ============================================================================

export interface HomeFeaturesKeys {
  explore: {
    title: string;
    description: string;
  };
  filter: {
    title: string;
    description: string;
  };
  favorites: {
    title: string;
    description: string;
  };
  interface: {
    title: string;
    description: string;
  };
}

export interface HomeCtaKeys {
  title: string;
  description: string;
  button: string;
}

export interface HomeKeys {
  title: string;
  subtitle: string;
  features: HomeFeaturesKeys;
  cta: HomeCtaKeys;
}

// ============================================================================
// Pokemon Keys
// ============================================================================

export interface PokemonListKeys {
  title: string;
  subtitle: string;
  found: string;
  found_one: string;
  notFound: string;
  notFoundDescription: string;
  loading: string;
}

export interface PokemonDetailsTabsKeys {
  stats: string;
  abilities: string;
  sprites: string;
}

export interface PokemonDetailsSpritesTypesKeys {
  front_default: string;
  back_default: string;
  front_shiny: string;
  back_shiny: string;
}

export interface PokemonDetailsKeys {
  title: string;
  height: string;
  weight: string;
  baseExperience: string;
  abilities: string;
  hiddenAbility: string;
  stats: string;
  sprites: string;
  types: string;
  tabs: PokemonDetailsTabsKeys;
  sprites_types: PokemonDetailsSpritesTypesKeys;
}

export interface PokemonStatsKeys {
  hp: string;
  attack: string;
  defense: string;
  "special-attack": string;
  "special-defense": string;
  speed: string;
}

export interface PokemonSearchKeys {
  placeholder: string;
  noResults: string;
}

export interface PokemonFiltersKeys {
  type: string;
  sortBy: string;
  sortOrder: string;
  all: string;
  asc: string;
  desc: string;
  name: string;
  id: string;
  height: string;
  weight: string;
}

export interface PokemonKeys {
  list: PokemonListKeys;
  details: PokemonDetailsKeys;
  stats: PokemonStatsKeys;
  search: PokemonSearchKeys;
  filters: PokemonFiltersKeys;
}

// ============================================================================
// Favorites Keys
// ============================================================================

export interface FavoritesEmptyKeys {
  title: string;
  description: string;
  button: string;
}

export interface FavoritesActionsKeys {
  add: string;
  remove: string;
  clear: string;
  clearConfirm: string;
  clearDescription: string;
  clearButton: string;
}

export interface FavoritesSearchKeys {
  placeholder: string;
  noResults: string;
}

export interface FavoritesKeys {
  title: string;
  subtitle: string;
  subtitle_zero: string;
  empty: FavoritesEmptyKeys;
  actions: FavoritesActionsKeys;
  search: FavoritesSearchKeys;
}

// ============================================================================
// Comparison Keys
// ============================================================================

export interface ComparisonEmptyKeys {
  title: string;
  description: string;
  button: string;
}

export interface ComparisonSummaryKeys {
  title: string;
  averageHeight: string;
  averageWeight: string;
  averageBaseExp: string;
  mostCommonType: string;
  highestStat: string;
  lowestStat: string;
}

export interface ComparisonTableKeys {
  title: string;
  attribute: string;
}

export interface ComparisonActionsKeys {
  add: string;
  remove: string;
  view: string;
  clear: string;
  clearConfirm: string;
  clearDescription: string;
  clearButton: string;
  maxReached: string;
  alreadyAdded: string;
}

export interface ComparisonKeys {
  title: string;
  subtitle: string;
  empty: ComparisonEmptyKeys;
  summary: ComparisonSummaryKeys;
  table: ComparisonTableKeys;
  actions: ComparisonActionsKeys;
}

// ============================================================================
// PWA Keys
// ============================================================================

export interface PwaInstallBenefitsKeys {
  title: string;
  homeScreen: string;
  nativeLike: string;
  offline: string;
}

export interface PwaInstallActionsKeys {
  install: string;
  later: string;
}

export interface PwaInstallKeys {
  title: string;
  description: string;
  benefits: PwaInstallBenefitsKeys;
  storage: string;
  actions: PwaInstallActionsKeys;
}

export interface PwaUpdateActionsKeys {
  update: string;
  later: string;
}

export interface PwaUpdateKeys {
  title: string;
  description: string;
  actions: PwaUpdateActionsKeys;
}

export interface PwaKeys {
  install: PwaInstallKeys;
  update: PwaUpdateKeys;
}

// ============================================================================
// Settings Keys
// ============================================================================

export interface SettingsLanguageKeys {
  title: string;
  description: string;
}

export interface SettingsThemeKeys {
  title: string;
  description: string;
  light: string;
  dark: string;
  system: string;
}

export interface SettingsCacheKeys {
  title: string;
  description: string;
  size: string;
  clear: string;
  clearDescription: string;
  currentSize: string;
}

export interface SettingsAppInfoKeys {
  title: string;
  installationStatus: string;
  version: string;
  features: string;
  installed: string;
  browser: string;
}

export interface SettingsKeys {
  title: string;
  description: string;
  language: SettingsLanguageKeys;
  theme: SettingsThemeKeys;
  cache: SettingsCacheKeys;
  appInfo: SettingsAppInfoKeys;
  autoSave: string;
}

// ============================================================================
// Errors Keys
// ============================================================================

export interface ErrorsKeys {
  generic: string;
  network: string;
  notFound: string;
  pokemonNotFound: string;
  loadingPokemon: string;
  loadingDetails: string;
}

// ============================================================================
// Units Keys
// ============================================================================

export interface UnitsKeys {
  meters: string;
  kilograms: string;
  experience: string;
}

// ============================================================================
// Common Keys
// ============================================================================

export interface CommonKeys {
  yes: string;
  no: string;
  ok: string;
  or: string;
  and: string;
  of: string;
  in: string;
  at: string;
  by: string;
  to: string;
  from: string;
}

// ============================================================================
// Filters Keys
// ============================================================================

export interface FiltersSearchKeys {
  label: string;
  placeholder: string;
  button: string;
}

export interface FiltersTypeKeys {
  label: string;
  all: string;
}

export interface FiltersSortKeys {
  label: string;
  order: string;
  name: string;
  id: string;
  height: string;
  weight: string;
  asc: string;
  desc: string;
}

export interface FiltersActionsKeys {
  clear: string;
}

export interface FiltersKeys {
  title: string;
  search: FiltersSearchKeys;
  type: FiltersTypeKeys;
  sort: FiltersSortKeys;
  actions: FiltersActionsKeys;
  conflict: string;
}

// ============================================================================
// List Keys
// ============================================================================

export interface ListKeys {
  notFound: string;
  notFoundDescription: string;
  found: string;
  loading: string;
}

// ============================================================================
// Details Keys
// ============================================================================

export interface DetailsFavoriteKeys {
  add: string;
  remove: string;
}

export interface DetailsTabsKeys {
  stats: string;
  abilities: string;
  images: string;
}

export interface DetailsStatsKeys {
  title: string;
  baseExperience: string;
}

export interface DetailsAbilitiesKeys {
  title: string;
  hidden: string;
}

export interface DetailsSpritesKeys {
  title: string;
  frontDefault: string;
  backDefault: string;
  frontShiny: string;
  backShiny: string;
}

export interface DetailsKeys {
  loading: string;
  loadingDetails: string;
  error: string;
  errorLoading: string;
  notFound: string;
  backToList: string;
  favorite: DetailsFavoriteKeys;
  share: string;
  tabs: DetailsTabsKeys;
  stats: DetailsStatsKeys;
  abilities: DetailsAbilitiesKeys;
  sprites: DetailsSpritesKeys;
}

// ============================================================================
// Main Translation Keys Interface
// ============================================================================

export interface TranslationKeys {
  app: AppKeys;
  navigation: NavigationKeys;
  actions: ActionsKeys;
  home: HomeKeys;
  pokemon: PokemonKeys;
  favorites: FavoritesKeys;
  comparison: ComparisonKeys;
  pwa: PwaKeys;
  settings: SettingsKeys;
  errors: ErrorsKeys;
  units: UnitsKeys;
  common: CommonKeys;
  filters: FiltersKeys;
  list: ListKeys;
  details: DetailsKeys;
}

// ============================================================================
// Utility Types for Key Paths
// ============================================================================

/**
 * Converte um objeto aninhado em um union type de strings com paths
 * Exemplo: "app.name" | "pokemon.list.title" | etc.
 */
export type NestedKeyOf<ObjectType extends object> = {
  [Key in keyof ObjectType & (string | number)]: ObjectType[Key] extends object
    ? `${Key}` | `${Key}.${NestedKeyOf<ObjectType[Key]>}`
    : `${Key}`;
}[keyof ObjectType & (string | number)];

/**
 * Tipo para todas as chaves de tradução disponíveis
 */
export type I18nKey = NestedKeyOf<TranslationKeys>;

/**
 * Tipo para parâmetros de interpolação
 */
export type I18nParams = Record<string, string | number>;

/**
 * Tipo para opções de tradução
 */
export interface I18nOptions {
  defaultValue?: string;
  count?: number;
  [key: string]: any;
}
