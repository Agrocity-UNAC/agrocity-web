/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import api from "../services/api";
import type { User } from "../types/User";

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
  fetchProfile: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });

        try {
          // Hacer login
          const response = await api.post("/auth/login", {
            email,
            password,
          });

          const { access_token } = response.data;

          // Guardar token en localStorage
          localStorage.setItem("auth_token", access_token);

          // Obtener datos del usuario
          const profileResponse = await api.get("/auth/profile", {
            headers: {
              Authorization: `Bearer ${access_token}`,
            },
          });

          const user = profileResponse.data;

          set({
            user,
            token: access_token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error: any) {
          const errorMessage =
            error.response?.data?.message || "Error al iniciar sesión";

          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      fetchProfile: async () => {
        const { token } = get();

        if (!token) {
          throw new Error("No hay token disponible");
        }

        try {
          const response = await api.get("/auth/profile");
          const user = response.data;

          set({
            user,
            isAuthenticated: true,
            error: null,
          });
        } catch (error: any) {
          const errorMessage =
            error.response?.data?.message || "Error al obtener perfil";

          set({
            user: null,
            token: null,
            isAuthenticated: false,
            error: errorMessage,
          });

          // Limpiar token si no es válido
          localStorage.removeItem("auth_token");

          throw new Error(errorMessage);
        }
      },

      logout: () => {
        localStorage.removeItem("auth_token");
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          error: null,
        });
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
