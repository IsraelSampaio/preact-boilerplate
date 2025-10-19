import { useTranslation as useI18nTranslation } from "react-i18next";
import type {
  UseTranslationReturn,
  I18nKey,
  I18nParams,
  I18nOptions,
  LanguageInfo
} from "../types";

/**
 * Hook personalizado para tradução
 * Extensão do useTranslation do react-i18next com funcionalidades adicionais
 */
export const useTranslation = (namespace: string = "translation"): UseTranslationReturn => {
  const { t, i18n, ready } = useI18nTranslation(namespace);

  /**
   * Função de tradução com fallback
   * @param {string} key Chave da tradução
   * @param {object} options Opções de interpolação e configuração
   * @returns {string} Texto traduzido
   */
  const translate = (key: I18nKey, options: I18nOptions & I18nParams = {}): string => {
    if (!ready) {
      return key; // Retorna a chave enquanto não carrega
    }

    try {
      const translated = t(key, options as any);

      // Se a tradução é igual à chave, pode ser que não exista
      if (translated === key && !options.defaultValue) {
        console.warn(`Translation missing for key: ${key}`);
      }

      return translated as string;
    } catch (error) {
      console.error(`Translation error for key "${key}":`, error);
      return key;
    }
  };

  /**
   * Muda o idioma da aplicação
   * @param {string} language Código do idioma (pt-BR, en-US)
   * @returns {Promise} Promise que resolve quando o idioma for alterado
   */
  const setLanguage = async (language: string): Promise<boolean> => {
    try {
      // Verificar se o idioma é suportado
      const supportedLanguages = i18n.options.supportedLngs || [
        "pt-BR",
        "en-US",
      ];
      if (!supportedLanguages.includes(language)) {
        console.warn(
          `Language ${language} is not supported. Using fallback: pt-BR`,
        );
        language = "pt-BR";
      }

      await i18n.changeLanguage(language);

      // Salvar preferência no localStorage
      localStorage.setItem("pokemon-app-language", language);

      // Disparar evento customizado para outros componentes
      window.dispatchEvent(
        new CustomEvent("languageChanged", {
          detail: { language },
        }),
      );

      return true;
    } catch (error) {
      console.error("Error changing language:", error);
      return false;
    }
  };

  /**
   * Obtém informações do idioma atual
   * @returns {object} Informações do idioma
   */
  const currentLanguageInfo = (): LanguageInfo => {
    const current = i18n?.language || "pt-BR";
    return {
      code: current,
      name: current === "pt-BR" ? "Português (Brasil)" : "English",
      nativeName: current === "pt-BR" ? "Português" : "English",
      flag: current === "pt-BR" ? "🇧🇷" : "🇺🇸",
    };
  };

  /**
   * Obtém lista de idiomas disponíveis com informações
   * @returns {Array} Lista de idiomas disponíveis
   */
  const availableLanguages = (): LanguageInfo[] => {
    // Lista fixa de idiomas únicos para evitar duplicatas
    const supportedLanguages = ["pt-BR", "en"];

    return supportedLanguages.map((lng) => ({
      code: lng,
      name: lng === "pt-BR" ? "Português (Brasil)" : "English",
      nativeName: lng === "pt-BR" ? "Português" : "English",
      flag: lng === "pt-BR" ? "🇧🇷" : "🇺🇸",
    }));
  };

  /**
   * Verifica se está carregando traduções
   * @returns {boolean} True se ainda está carregando
   */
  const isLoading = (): boolean => {
    return !ready;
  };

  /**
   * Obtém o idioma atual
   * @returns {string} Código do idioma atual
   */
  const currentLanguage = (): string => {
    return i18n.language;
  };

  /**
   * Traduz baseado em contagem (singular/plural)
   * @param {string} key Chave base da tradução
   * @param {number} count Número para determinar plural
   * @param {object} options Opções adicionais
   * @returns {string} Texto traduzido
   */
  const translateCount = (key: I18nKey, count: number, options: I18nOptions & I18nParams = {}): string => {
    const pluralKey = count === 1 ? key : `${key}_other` as I18nKey;

    return translate(pluralKey, {
      count,
      ...options,
    });
  };

  /**
   * Traduz e formata com interpolação de data
   * @param {string} key Chave da tradução
   * @param {Date} date Data para formatar
   * @param {object} options Opções de formatação
   * @returns {string} Texto traduzido com data formatada
   */
  const translateDate = (key: I18nKey, date: Date, options: I18nOptions & I18nParams = {}): string => {
    const formatter = new Intl.DateTimeFormat(currentLanguage(), {
      dateStyle: "medium",
      timeStyle: "short",
      ...options,
    });

    return translate(key, {
      date: formatter.format(date),
    });
  };

  /**
   * Traduz e formata números
   * @param {string} key Chave da tradução
   * @param {number} number Número para formatar
   * @param {object} options Opções de formatação
   * @returns {string} Texto traduzido com número formatado
   */
  const translateNumber = (key: I18nKey, number: number, options: I18nOptions & I18nParams = {}): string => {
    const formatter = new Intl.NumberFormat(currentLanguage(), options as any);

    return translate(key, {
      number: formatter.format(number),
    });
  };

  /**
   * Traduz array de chaves e retorna array de traduções
   * @param {Array<string>} keys Array de chaves
   * @param {object} options Opções comuns para todas as traduções
   * @returns {Array<string>} Array de traduções
   */
  const translateMultiple = (keys: I18nKey[], options: I18nOptions & I18nParams = {}): string[] => {
    return keys.map((key) => translate(key, options));
  };

  /**
   * Verifica se uma tradução existe
   * @param {string} key Chave da tradução
   * @returns {boolean} True se a tradução existe
   */
  const hasTranslation = (key: I18nKey): boolean => {
    return i18n.exists(key);
  };

  /**
   * Obtém tradução raw (sem interpolação)
   * @param {string} key Chave da tradução
   * @returns {string} Tradução raw
   */
  const getRawTranslation = (key: I18nKey): string => {
    return i18n.getResource(currentLanguage(), "translation", key);
  };

  return {
    // Função principal de tradução (alias para melhor DX)
    t: translate,
    translate,

    // Gerenciamento de idioma
    setLanguage,
    currentLanguage,
    currentLanguageInfo,
    availableLanguages,

    // Estado
    isLoading,
    ready,

    // Funções utilitárias
    translateCount,
    translateDate,
    translateNumber,
    translateMultiple,
    hasTranslation,
    getRawTranslation,

    // Instância do i18n (para casos avançados)
    i18n,
  };
};
