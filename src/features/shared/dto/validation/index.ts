/**
 * DTOs de validação compartilhados
 * Contém validadores genéricos e utilitários
 */

interface ValidationResult {
  isValid: boolean;
  error?: string;
  errors?: Record<string, string>;
}

interface NotificationData {
  type?: string;
  title?: string;
  message?: string;
}

/**
 * Validador para dados de UI
 */
export class UIValidationDTO {
  /**
   * Valida tema
   * @param theme
   * @returns ValidationResult
   */
  static validateTheme(theme: string): ValidationResult {
    const validThemes = ["light", "dark", "auto"];

    if (!theme) {
      return { isValid: false, error: "Tema é obrigatório" };
    }

    if (!validThemes.includes(theme)) {
      return {
        isValid: false,
        error: `Tema deve ser um dos seguintes: ${validThemes.join(", ")}`,
      };
    }

    return { isValid: true };
  }

  /**
   * Valida notificação
   * @param notification
   * @returns ValidationResult
   */
  static validateNotification(notification: NotificationData): ValidationResult {
    const errors: Record<string, string> = {};
    let isValid = true;

    if (!notification.type) {
      errors.type = "Tipo da notificação é obrigatório";
      isValid = false;
    } else {
      const validTypes = ["success", "error", "warning", "info"];
      if (!validTypes.includes(notification.type)) {
        errors.type = `Tipo deve ser um dos seguintes: ${validTypes.join(
          ", ",
        )}`;
        isValid = false;
      }
    }

    if (!notification.message) {
      errors.message = "Mensagem é obrigatória";
      isValid = false;
    } else if (notification.message.length > 500) {
      errors.message = "Mensagem deve ter no máximo 500 caracteres";
      isValid = false;
    }

    if (notification.title && notification.title.length > 100) {
      errors.title = "Título deve ter no máximo 100 caracteres";
      isValid = false;
    }

    return { isValid, errors };
  }
}

/**
 * Validador genérico para formulários
 */
export class FormValidationDTO {
  /**
   * Valida campos obrigatórios
   * @param data
   * @param requiredFields
   * @returns ValidationResult
   */
  static validateRequired(data: Record<string, any>, requiredFields: string[]): ValidationResult {
    const errors: Record<string, string> = {};
    let isValid = true;

    requiredFields.forEach((field) => {
      if (
        !data[field] ||
        (typeof data[field] === "string" && data[field].trim() === "")
      ) {
        errors[field] = `${field} é obrigatório`;
        isValid = false;
      }
    });

    return { isValid, errors };
  }

  /**
   * Valida comprimento de string
   * @param value
   * @param min
   * @param max
   * @param fieldName
   * @returns ValidationResult
   */
  static validateStringLength(value: string, min: number, max: number, fieldName: string): ValidationResult {
    if (value.length < min) {
      return {
        isValid: false,
        error: `${fieldName} deve ter pelo menos ${min} caracteres`,
      };
    }

    if (value.length > max) {
      return {
        isValid: false,
        error: `${fieldName} deve ter no máximo ${max} caracteres`,
      };
    }

    return { isValid: true };
  }

  /**
   * Valida número
   * @param value
   * @param min
   * @param max
   * @param fieldName
   * @returns ValidationResult
   */
  static validateNumber(value: number | string, min: number, max: number, fieldName: string): ValidationResult {
    const numValue = Number(value);

    if (isNaN(numValue)) {
      return {
        isValid: false,
        error: `${fieldName} deve ser um número válido`,
      };
    }

    if (numValue < min) {
      return {
        isValid: false,
        error: `${fieldName} deve ser pelo menos ${min}`,
      };
    }

    if (numValue > max) {
      return {
        isValid: false,
        error: `${fieldName} deve ser no máximo ${max}`,
      };
    }

    return { isValid: true };
  }

  /**
   * Valida URL
   * @param url
   * @returns ValidationResult
   */
  static validateUrl(url: string): ValidationResult {
    if (!url) {
      return { isValid: false, error: "URL é obrigatória" };
    }

    try {
      new URL(url);
      return { isValid: true };
    } catch {
      return { isValid: false, error: "URL inválida" };
    }
  }

  /**
   * Valida data
   * @param date
   * @returns ValidationResult
   */
  static validateDate(date: string): ValidationResult {
    if (!date) {
      return { isValid: false, error: "Data é obrigatória" };
    }

    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
      return { isValid: false, error: "Data inválida" };
    }

    return { isValid: true };
  }
}
