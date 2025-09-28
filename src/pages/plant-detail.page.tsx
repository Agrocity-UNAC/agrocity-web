import DashboardLayout from "../components/organisms/DashboardLayout";
import PlantDetailTemplate from "../components/templates/PlantDetailTemplate";
import { usePlantDetail } from "../hooks/usePlantDetail";
import { usePlantNavigation } from "../hooks/usePlantNavigation";

const PlantDetailPage = () => {
  const { plant, loading, error } = usePlantDetail();
  const { goBackToPlants } = usePlantNavigation();

  return (
    <DashboardLayout>
      <PlantDetailTemplate
        plant={plant}
        loading={loading}
        error={error}
        onBack={goBackToPlants}
      />
    </DashboardLayout>
  );
};

export default PlantDetailPage;
