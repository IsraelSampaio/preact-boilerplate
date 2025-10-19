import { useState } from "preact/hooks";
import { useAuth } from "../../hooks/useAuth";
import { LoginFormPresentation } from "../presentations/LoginFormPresentation";

/**
 * Componente container do formulário de login (lógica de negócio)
 */
export const LoginFormContainer = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      return;
    }

    await login({ email, password });
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <LoginFormPresentation
      email={email}
      password={password}
      showPassword={showPassword}
      isLoading={isLoading}
      error={error}
      onEmailChange={handleEmailChange}
      onPasswordChange={handlePasswordChange}
      onTogglePasswordVisibility={togglePasswordVisibility}
      onSubmit={handleSubmit}
    />
  );
};
