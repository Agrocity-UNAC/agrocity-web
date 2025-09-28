import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { usePlantsStore } from "../store/plantsStore";

export const usePlantDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { detailedPlant, loadingDetails, error, fetchPlantById, clearError } =
    usePlantsStore();

  useEffect(() => {
    if (id) {
      fetchPlantById(id);
    }
    // Cleanup function to clear error on unmount
    return () => {
      clearError();
    };
  }, [id, fetchPlantById, clearError]);

  return {
    plant: detailedPlant,
    loading: loadingDetails,
    error,
    plantId: id,
  };
};
