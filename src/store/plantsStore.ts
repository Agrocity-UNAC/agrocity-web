/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";
import api from "../services/api";
import type { Plant, DetailedPlant, CreatePlantData } from "../types/Plant";

interface PlantsState {
  plants: Plant[];
  loading: boolean;
  error: string | null;
  selectedPlant: Plant | null;
  detailedPlant: DetailedPlant | null;
  loadingDetails: boolean;
  creating: boolean;

  // Actions
  fetchPlants: () => Promise<void>;
  fetchPlantById: (id: string) => Promise<void>;
  createPlant: (plantData: CreatePlantData) => Promise<Plant | null>;
  setSelectedPlant: (plant: Plant | null) => void;
  clearError: () => void;
}

export const usePlantsStore = create<PlantsState>((set, get) => ({
  plants: [],
  loading: false,
  error: null,
  selectedPlant: null,
  detailedPlant: null,
  loadingDetails: false,
  creating: false, // Inicializar nuevo estado

  fetchPlants: async () => {
    set({ loading: true, error: null });
    try {
      const response = await api.get<Plant[]>("/plants");
      set({ plants: response.data, loading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || "Error al cargar las plantas",
        loading: false,
      });
    }
  },

  fetchPlantById: async (id: string) => {
    set({ loadingDetails: true, error: null });
    try {
      const response = await api.get<DetailedPlant>(`/plants/${id}`);
      set({ detailedPlant: response.data, loadingDetails: false });
    } catch (error: any) {
      set({
        error:
          error.response?.data?.message ||
          "Error al cargar los detalles de la planta",
        loadingDetails: false,
      });
    }
  },

  // Nuevo método para crear plantas
  createPlant: async (plantData: CreatePlantData) => {
    set({ creating: true, error: null });
    try {
      const response = await api.post<Plant>("/plants", plantData);
      const newPlant = response.data;

      // Agregar la nueva planta al estado existente
      const currentPlants = get().plants;
      set({
        plants: [...currentPlants, newPlant],
        creating: false,
      });

      return newPlant;
    } catch (error: any) {
      set({
        error: error.response?.data?.message || "Error al crear la planta",
        creating: false,
      });
      return null;
    }
  },

  setSelectedPlant: (plant) => {
    set({ selectedPlant: plant });
  },

  clearError: () => {
    set({ error: null });
  },
}));
