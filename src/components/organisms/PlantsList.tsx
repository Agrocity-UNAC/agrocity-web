import React from "react";
import { usePlants } from "../../hooks/usePlants";
import Typography from "../atoms/Typography";
import Button from "../atoms/Button";
import Icon from "../atoms/Icon";
import SearchInput from "../molecules/SearchInput";
import PlantCard from "../molecules/PlantCard";
import PlantsTable from "../molecules/PlantsTable";
import type { Plant } from "../../types/Plant";

interface PlantsListProps {
  onSelectPlant?: (plant: Plant) => void;
  onViewPlant?: (plant: Plant) => void;
}

const PlantsList: React.FC<PlantsListProps> = ({
  onSelectPlant,
  onViewPlant,
}) => {
  const {
    plants,
    loading,
    error,
    viewMode,
    searchTerm,
    setViewMode,
    setSearchTerm,
    clearError,
  } = usePlants();

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Icon
              name="exclamation-triangle"
              className="h-5 w-5 text-red-400 mr-2"
            />
            <Typography variant="body" className="text-red-800">
              {error}
            </Typography>
          </div>
          <Button variant="outline" size="sm" onClick={clearError}>
            Reintentar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header con búsqueda y controles de vista */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1 max-w-md">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Buscar plantas..."
            className="w-full"
          />
        </div>

        <div className="flex items-center gap-2">
          <Typography variant="body" className="text-gray-600 mr-2">
            Vista:
          </Typography>
          <Button
            variant={viewMode === "grid" ? "primary" : "outline"}
            size="sm"
            onClick={() => setViewMode("grid")}
            className="flex items-center gap-1"
          >
            <Icon name="view-grid" className="h-4 w-4" />
            Tarjetas
          </Button>
          <Button
            variant={viewMode === "table" ? "primary" : "outline"}
            size="sm"
            onClick={() => setViewMode("table")}
            className="flex items-center gap-1"
          >
            <Icon name="view-list" className="h-4 w-4" />
            Tabla
          </Button>
        </div>
      </div>

      {/* Contador de resultados */}
      <div className="flex items-center justify-between">
        <Typography variant="body" className="text-gray-600">
          {plants.length} planta{plants.length !== 1 ? "s" : ""} encontrada
          {plants.length !== 1 ? "s" : ""}
        </Typography>
      </div>

      {/* Lista de plantas */}
      {plants.length === 0 ? (
        <div className="text-center py-12">
          <Icon
            name="search"
            className="h-12 w-12 text-gray-400 mx-auto mb-4"
          />
          <Typography variant="h3" className="text-gray-900 mb-2">
            No se encontraron plantas
          </Typography>
          <Typography variant="body" className="text-gray-500">
            {searchTerm
              ? "Intenta con otros términos de búsqueda"
              : "Aún no hay plantas disponibles"}
          </Typography>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {plants.map((plant) => (
            <PlantCard
              key={plant.id}
              plant={plant}
              onSelect={onSelectPlant}
              onView={onViewPlant}
            />
          ))}
        </div>
      ) : (
        <PlantsTable
          plants={plants}
          onSelect={onSelectPlant}
          onView={onViewPlant}
        />
      )}
    </div>
  );
};

export default PlantsList;
