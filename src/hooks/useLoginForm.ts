import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "../store/authStore";

export const useLoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();
  const { login, isLoading, error, clearError } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    try {
      await login(email, password);
      // Redirigir al dashboard después del login exitoso
      navigate("/dashboard");
    } catch (error) {
      // El error ya se maneja en el store
      console.error("Login failed:", error);
    }
  };

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setRememberMe(false);
    clearError();
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    rememberMe,
    setRememberMe,
    handleSubmit,
    resetForm,
    isLoading,
    error,
  };
};
