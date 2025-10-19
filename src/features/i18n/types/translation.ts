/**
 * Tipos para o hook de tradução
 */

import type { I18nKey, I18nParams, I18nOptions } from "./keys";

// ============================================================================
// Language Information Types
// ============================================================================

export interface LanguageInfo {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

// ============================================================================
// Translation Hook Return Type
// ============================================================================

export interface UseTranslationReturn {
  // Função principal de tradução
  t: (key: I18nKey, options?: I18nOptions & I18nParams) => string;
  translate: (key: I18nKey, options?: I18nOptions & I18nParams) => string;

  // Gerenciamento de idioma
  setLanguage: (language: string) => Promise<boolean>;
  currentLanguage: () => string;
  currentLanguageInfo: () => LanguageInfo;
  availableLanguages: () => LanguageInfo[];

  // Estado
  isLoading: () => boolean;
  ready: boolean;

  // Funções utilitárias
  translateCount: (key: I18nKey, count: number, options?: I18nOptions & I18nParams) => string;
  translateDate: (key: I18nKey, date: Date, options?: I18nOptions & I18nParams) => string;
  translateNumber: (key: I18nKey, number: number, options?: I18nOptions & I18nParams) => string;
  translateMultiple: (keys: I18nKey[], options?: I18nOptions & I18nParams) => string[];
  hasTranslation: (key: I18nKey) => boolean;
  getRawTranslation: (key: I18nKey) => string;

  // Instância do i18n (para casos avançados)
  i18n: any;
}

// ============================================================================
// Supported Languages
// ============================================================================

export type SupportedLanguage = "pt-BR" | "en";

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = ["pt-BR", "en"];

// ============================================================================
// Language Detection Types
// ============================================================================

export interface LanguageDetectionOptions {
  order: string[];
  lookupLocalStorage: string;
  caches: string[];
  checkWhitelist: boolean;
  convertDetectedLanguage: (lng: string) => SupportedLanguage;
}

// ============================================================================
// i18n Configuration Types
// ============================================================================

export interface I18nConfig {
  fallbackLng: SupportedLanguage;
  supportedLngs: SupportedLanguage[];
  detection: LanguageDetectionOptions;
  interpolation: {
    escapeValue: boolean;
  };
  debug: boolean;
  defaultNS: string;
  ns: string[];
  load: string;
  nonExplicitSupportedLngs: boolean;
  fallbackNS: boolean;
  pluralSeparator: string;
  contextSeparator: string;
  saveMissing: boolean;
  updateMissing: boolean;
  react: {
    useSuspense: boolean;
  };
}

// ============================================================================
// Translation Resources Type
// ============================================================================

export interface TranslationResources {
  [language: string]: {
    translation: Record<string, any>;
  };
}
