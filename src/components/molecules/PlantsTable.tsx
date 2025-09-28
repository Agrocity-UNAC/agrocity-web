import React from "react";
import type { Plant } from "../../types/Plant";
import Typography from "../atoms/Typography";
import Button from "../atoms/Button";

interface PlantsTableProps {
  plants: Plant[];
  onSelect?: (plant: Plant) => void;
  onView?: (plant: Plant) => void;
}

const PlantsTable: React.FC<PlantsTableProps> = ({
  plants,
  onSelect,
  onView,
}) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "EASY":
        return "text-green-600";
      case "MODERATE":
        return "text-yellow-600";
      case "HARD":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Planta
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tipo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Dificultad
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cuidados
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Madurez
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {plants.map((plant) => (
              <tr key={plant.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <img
                      className="h-12 w-12 rounded-lg object-cover"
                      src={plant.image}
                      alt={plant.commonName}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "/placeholder-plant.jpg";
                      }}
                    />
                    <div className="ml-4">
                      <Typography
                        variant="body"
                        className="font-medium text-gray-900"
                      >
                        {plant.commonName}
                      </Typography>
                      <Typography
                        variant="body"
                        className="text-gray-500 italic"
                      >
                        {plant.scientificName}
                      </Typography>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                    {plant.plantType}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Typography
                    variant="body"
                    className={`font-medium ${getDifficultyColor(
                      plant.difficulty
                    )}`}
                  >
                    {plant.difficulty}
                  </Typography>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    ☀️ {plant.sunlight}
                  </div>
                  <div className="text-sm text-gray-500">
                    💧 {plant.waterNeed}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {plant.daysToMaturity} días
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex gap-2 justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onView?.(plant)}
                    >
                      Ver
                    </Button>
                    {onSelect && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => onSelect(plant)}
                      >
                        Seleccionar
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlantsTable;
