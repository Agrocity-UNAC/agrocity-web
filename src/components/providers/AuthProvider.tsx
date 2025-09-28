import { useEffect } from "react";
import { useAuthStore } from "../../store/authStore";

interface AuthProviderProps {
  children: React.ReactNode;
}

const AuthProvider = ({ children }: AuthProviderProps) => {
  const { token, fetchProfile, logout } = useAuthStore();

  useEffect(() => {
    // Si hay un token guardado, intentar obtener el perfil del usuario
    const initializeAuth = async () => {
      const savedToken = localStorage.getItem("auth_token");

      if (savedToken && !token) {
        try {
          await fetchProfile();
        } catch (error) {
          // Si el token no es válido, hacer logout
          logout();
        }
      }
    };

    initializeAuth();
  }, [token, fetchProfile, logout]);

  return <>{children}</>;
};

export default AuthProvider;
