import React from "react";
import { useNavigate } from "react-router";
import ContentCard from "../molecules/ContentCard";
import PlantsList from "../organisms/PlantsList";
import Button from "../atoms/Button";
import type { Plant } from "../../types/Plant";

interface PlantsTemplateProps {
  onSelectPlant?: (plant: Plant) => void;
  onViewPlant?: (plant: Plant) => void;
}

const PlantsTemplate: React.FC<PlantsTemplateProps> = ({
  onSelectPlant,
  onViewPlant,
}) => {
  const navigate = useNavigate();

  const handleCreatePlant = () => {
    navigate("/plants/create");
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <ContentCard
        title="Lista de plantas 🌱"
        subtitle="Explora y gestiona todas las plantas urbanas disponibles en nuestro catálogo."
        variant="compact"
      >
        <div className="mt-4">
          <Button variant="primary" onClick={handleCreatePlant}>
            Crear Nueva Planta
          </Button>
        </div>
      </ContentCard>

      {/* Plants List Section */}
      <PlantsList onSelectPlant={onSelectPlant} onViewPlant={onViewPlant} />
    </div>
  );
};

export default PlantsTemplate;
