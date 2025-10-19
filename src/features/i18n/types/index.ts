/**
 * Tipos de internacionalização (i18n)
 * Centraliza todos os tipos relacionados a tradução
 */

// Key types
export type {
  I18nKey,
  I18nParams,
  I18nOptions,
  TranslationKeys,
  NestedKeyOf,
} from "./keys";

export type {
  AppKeys,
  NavigationKeys,
  ActionsKeys,
  HomeKeys,
  HomeFeaturesKeys,
  HomeCtaKeys,
  PokemonKeys,
  PokemonListKeys,
  PokemonDetailsKeys,
  PokemonDetailsTabsKeys,
  PokemonDetailsSpritesTypesKeys,
  PokemonStatsKeys,
  PokemonSearchKeys,
  PokemonFiltersKeys,
  FavoritesKeys,
  FavoritesEmptyKeys,
  FavoritesActionsKeys,
  FavoritesSearchKeys,
  ComparisonKeys,
  ComparisonEmptyKeys,
  ComparisonSummaryKeys,
  ComparisonTableKeys,
  ComparisonActionsKeys,
  PwaKeys,
  PwaInstallKeys,
  PwaInstallBenefitsKeys,
  PwaInstallActionsKeys,
  PwaUpdateKeys,
  PwaUpdateActionsKeys,
  SettingsKeys,
  SettingsLanguageKeys,
  SettingsThemeKeys,
  SettingsCacheKeys,
  SettingsAppInfoKeys,
  ErrorsKeys,
  UnitsKeys,
  CommonKeys,
  FiltersKeys,
  FiltersSearchKeys,
  FiltersTypeKeys,
  FiltersSortKeys,
  FiltersActionsKeys,
  ListKeys,
  DetailsKeys,
  DetailsFavoriteKeys,
  DetailsTabsKeys,
  DetailsStatsKeys,
  DetailsAbilitiesKeys,
  DetailsSpritesKeys,
} from "./keys";

// Translation hook types
export type {
  UseTranslationReturn,
  LanguageInfo,
  SupportedLanguage,
  LanguageDetectionOptions,
  I18nConfig,
  TranslationResources,
} from "./translation";

export { SUPPORTED_LANGUAGES } from "./translation";
