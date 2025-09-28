import { useNavigate } from "react-router-dom";

export const usePlantNavigation = () => {
  const navigate = useNavigate();

  const goToPlantDetail = (plantId: string) => {
    navigate(`/plants/${plantId}`);
  };

  const goBackToPlants = () => {
    navigate("/plants");
  };

  return { goToPlantDetail, goBackToPlants };
};
