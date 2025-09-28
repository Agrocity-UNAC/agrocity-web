import DashboardLayout from "../components/organisms/DashboardLayout";
import PlantsTemplate from "../components/templates/PlantsTemplate";
import type { Plant } from "../types/Plant";
import { usePlantNavigation } from "../hooks/usePlantNavigation";

const PlantsPage = () => {
  const { goToPlantDetail } = usePlantNavigation();

  const handleSelectPlant = (plant: Plant) => {
    console.log("Plant selected:", plant);
    // Aquí puedes manejar la selección de planta
    // Por ejemplo, navegar a una página de detalles o abrir un modal
  };

  const handleViewPlant = (plant: Plant) => {
    goToPlantDetail(plant.id);
  };

  return (
    <DashboardLayout>
      <PlantsTemplate
        onSelectPlant={handleSelectPlant}
        onViewPlant={handleViewPlant}
      />
    </DashboardLayout>
  );
};

export default PlantsPage;
