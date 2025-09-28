import React from "react";
import type { Plant } from "../../types/Plant";
import Typography from "../atoms/Typography";
import Button from "../atoms/Button";
import ContentCard from "./ContentCard";

interface PlantCardProps {
  plant: Plant;
  onSelect?: (plant: Plant) => void;
  onView?: (plant: Plant) => void;
}

const PlantCard: React.FC<PlantCardProps> = ({ plant, onSelect, onView }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "EASY":
        return "text-green-600 bg-green-100";
      case "MODERATE":
        return "text-yellow-600 bg-yellow-100";
      case "HARD":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getPlantTypeColor = (type: string) => {
    switch (type) {
      case "VEGETABLE":
        return "text-green-700 bg-green-50";
      case "HERB":
        return "text-purple-700 bg-purple-50";
      case "FRUIT":
        return "text-orange-700 bg-orange-50";
      case "FLOWER":
        return "text-pink-700 bg-pink-50";
      default:
        return "text-blue-700 bg-blue-50";
    }
  };

  return (
    <ContentCard
      variant="compact"
      className="hover:shadow-lg transition-shadow duration-200 overflow-hidden"
    >
      <div className="relative mb-4">
        <img
          src={plant.image}
          alt={plant.commonName}
          className="w-full h-48 object-cover rounded-lg"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/placeholder-plant.jpg";
          }}
        />
        <div className="absolute top-2 right-2 flex gap-1">
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(
              plant.difficulty
            )}`}
          >
            {plant.difficulty}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <Typography
            variant="h3"
            className="text-lg font-semibold text-gray-900 mb-1"
          >
            {plant.commonName}
          </Typography>
          <Typography variant="body" className="text-sm text-gray-600 italic">
            {plant.scientificName}
          </Typography>
        </div>

        <div>
          <span
            className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getPlantTypeColor(
              plant.plantType
            )}`}
          >
            {plant.plantType}
          </span>
        </div>

        <div>
          <Typography
            variant="body"
            className="text-sm text-gray-700 line-clamp-2"
          >
            {plant.description}
          </Typography>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
          <div>
            <span className="font-medium">☀️ Luz:</span> {plant.sunlight}
          </div>
          <div>
            <span className="font-medium">💧 Agua:</span> {plant.waterNeed}
          </div>
          <div>
            <span className="font-medium">⏱️ Madurez:</span>{" "}
            {plant.daysToMaturity} días
          </div>
          <div>
            <span className="font-medium">🌱 Variedad:</span> {plant.variety}
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onView?.(plant)}
            className="flex-1"
          >
            Ver detalles
          </Button>
          {onSelect && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onSelect(plant)}
              className="flex-1"
            >
              Seleccionar
            </Button>
          )}
        </div>
      </div>
    </ContentCard>
  );
};

export default PlantCard;
