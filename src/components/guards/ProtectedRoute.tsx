import { Navigate, useLocation } from "react-router";
import { useAuthStore } from "../../store/authStore";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated, token } = useAuthStore();
  const location = useLocation();

  // Si no hay token o no está autenticado, redirigir al login
  if (!token || !isAuthenticated) {
    // Guardar la ubicación desde donde se intentó acceder para redirigir después del login
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
