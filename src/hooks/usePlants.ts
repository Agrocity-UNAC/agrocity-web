import { useEffect, useState } from "react";
import { usePlantsStore } from "../store/plantsStore";
import type { Plant } from "../types/Plant";

export const usePlants = () => {
  const {
    plants,
    loading,
    error,
    selectedPlant,
    fetchPlants,
    setSelectedPlant,
    clearError,
  } = usePlantsStore();

  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredPlants, setFilteredPlants] = useState<Plant[]>([]);

  useEffect(() => {
    fetchPlants();
  }, [fetchPlants]);

  useEffect(() => {
    if (searchTerm) {
      const filtered = plants.filter(
        (plant) =>
          plant.commonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          plant.scientificName
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          plant.variety.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredPlants(filtered);
    } else {
      setFilteredPlants(plants);
    }
  }, [plants, searchTerm]);

  return {
    plants: filteredPlants,
    loading,
    error,
    selectedPlant,
    viewMode,
    searchTerm,
    setViewMode,
    setSearchTerm,
    setSelectedPlant,
    clearError,
    refetch: fetchPlants,
  };
};
