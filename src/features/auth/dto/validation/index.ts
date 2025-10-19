/**
 * DTOs de validação para a feature Auth
 * Contém validadores específicos para autenticação
 */

interface ValidationResult {
  isValid: boolean;
  error?: string;
  errors?: Record<string, string>;
}

interface LoginData {
  email?: string;
  password?: string;
}

interface UserData {
  email?: string;
  name?: string;
  role?: string;
}

/**
 * Validador para dados de autenticação
 */
export class AuthValidationDTO {
  /**
   * Valida email
   * @param email
   * @returns ValidationResult
   */
  static validateEmail(email: string): ValidationResult {
    if (!email) {
      return { isValid: false, error: "Email é obrigatório" };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { isValid: false, error: "Email inválido" };
    }

    return { isValid: true };
  }

  /**
   * Valida senha
   * @param password
   * @returns ValidationResult
   */
  static validatePassword(password: string): ValidationResult {
    if (!password) {
      return { isValid: false, error: "Senha é obrigatória" };
    }

    if (password.length < 6) {
      return {
        isValid: false,
        error: "Senha deve ter pelo menos 6 caracteres",
      };
    }

    return { isValid: true };
  }

  /**
   * Valida dados de login
   * @param loginData
   * @returns ValidationResult
   */
  static validateLogin(loginData: LoginData): ValidationResult {
    const errors: Record<string, string> = {};
    let isValid = true;

    const emailValidation = this.validateEmail(loginData.email || "");
    if (!emailValidation.isValid) {
      errors.email = emailValidation.error || "";
      isValid = false;
    }

    const passwordValidation = this.validatePassword(loginData.password || "");
    if (!passwordValidation.isValid) {
      errors.password = passwordValidation.error || "";
      isValid = false;
    }

    return { isValid, errors };
  }

  /**
   * Valida dados de usuário
   * @param userData
   * @returns ValidationResult
   */
  static validateUser(userData: UserData): ValidationResult {
    const errors: Record<string, string> = {};
    let isValid = true;

    // Validar email
    const emailValidation = this.validateEmail(userData.email || "");
    if (!emailValidation.isValid) {
      errors.email = emailValidation.error || "";
      isValid = false;
    }

    // Validar nome
    if (!userData.name) {
      errors.name = "Nome é obrigatório";
      isValid = false;
    } else if (userData.name.length < 2) {
      errors.name = "Nome deve ter pelo menos 2 caracteres";
      isValid = false;
    } else if (userData.name.length > 100) {
      errors.name = "Nome deve ter no máximo 100 caracteres";
      isValid = false;
    }

    // Validar role
    const validRoles = ["user", "admin", "moderator"];
    if (userData.role && !validRoles.includes(userData.role)) {
      errors.role = `Role deve ser um dos seguintes: ${validRoles.join(", ")}`;
      isValid = false;
    }

    return { isValid, errors };
  }
}
