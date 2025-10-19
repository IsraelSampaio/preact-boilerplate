import type { ComponentChildren } from "preact";
import { useAuth } from "@features/auth/hooks/useAuth.js";

export interface ProtectedRouteProps {
  children: ComponentChildren;
  fallback?: ComponentChildren;
  redirectPath?: string;
}

export const ProtectedRoute = ({
  children,
  fallback,
}: ProtectedRouteProps) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Acesso Restrito</h2>
        <p>Você precisa fazer login para acessar esta página.</p>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
