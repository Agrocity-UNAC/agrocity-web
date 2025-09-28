import React from "react";
import FormField from "./FormField";
import TagInput from "./TagInput";
import type { CreatePlantData } from "../../types/Plant";

interface HarvestInfoStepProps {
  data: Partial<CreatePlantData>;
  onChange: (data: Partial<CreatePlantData>) => void;
}

const HarvestInfoStep: React.FC<HarvestInfoStepProps> = ({ data, onChange }) => {
  const handleChange = (field: keyof CreatePlantData, value: unknown) => {
    onChange({ [field]: value });
  };

  return (
    <div className="space-y-6">
      {/* Es cosechable */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ¿Es una planta cosechable? *
        </label>
        <div className="flex items-center space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="harvestable"
              checked={data.harvestable === true}
              onChange={() => handleChange("harvestable", true)}
              className="w-4 h-4 text-green-600 border-gray-300 focus:ring-green-500"
            />
            <span className="ml-2 text-sm text-gray-700">Sí</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="harvestable"
              checked={data.harvestable === false}
              onChange={() => handleChange("harvestable", false)}
              className="w-4 h-4 text-green-600 border-gray-300 focus:ring-green-500"
            />
            <span className="ml-2 text-sm text-gray-700">No</span>
          </label>
        </div>
      </div>

      {/* Campos que solo aparecen si es cosechable */}
      {data.harvestable && (
        <>
          {/* Tamaño de cosecha */}
          <FormField
            label="Tamaño promedio de cosecha"
            type="text"
            value={data.harvestSize || ""}
            onChange={(value) => handleChange("harvestSize", value)}
            placeholder="Ej: 2-3 kg por planta, 200g por mata"
          />

          {/* Método de almacenamiento */}
          <FormField
            label="Método de almacenamiento"
            type="text"
            value={data.storageMethod || ""}
            onChange={(value) => handleChange("storageMethod", value)}
            placeholder="Ej: refrigerado, lugar fresco y seco, congelado"
          />

          {/* Vida útil */}
          <FormField
            label="Vida útil (días)"
            type="number"
            value={data.shelfLife?.toString() || ""}
            onChange={(value) =>
              handleChange("shelfLife", value ? parseInt(value) : undefined)
            }
            placeholder="7"
          />

          {/* Partes comestibles */}
          <TagInput
            label="Partes comestibles"
            value={data.edibleParts || []}
            onChange={(values) => handleChange("edibleParts", values)}
            placeholder="Ej: hojas, frutos, raíz, tallos..."
          />

          {/* Información nutricional */}
          <FormField
            label="Información nutricional"
            type="textarea"
            value={data.nutritionalInfo || ""}
            onChange={(value) => handleChange("nutritionalInfo", value)}
            placeholder="Describe los beneficios nutricionales, vitaminas, minerales..."
          />
        </>
      )}

      {/* Descripción general (siempre visible) */}
      <FormField
        label="Descripción general"
        type="textarea"
        value={data.description || ""}
        onChange={(value) => handleChange("description", value)}
        placeholder="Descripción completa de la planta, sus características y usos..."
      />

      {/* Resumen de la información */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-green-800 mb-4">
          📋 Resumen de la planta
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-green-700">
              <strong>Nombre:</strong> {data.commonName || "No especificado"}
            </p>
            <p className="text-green-700">
              <strong>Científico:</strong> {data.scientificName || "No especificado"}
            </p>
            <p className="text-green-700">
              <strong>Familia:</strong> {data.family || "No especificado"}
            </p>
            <p className="text-green-700">
              <strong>Tipo:</strong> {data.plantType || "No especificado"}
            </p>
          </div>
          <div>
            <p className="text-green-700">
              <strong>Dificultad:</strong> {data.difficulty || "No especificado"}
            </p>
            <p className="text-green-700">
              <strong>Ciclo:</strong> {data.lifespan || "No especificado"}
            </p>
            <p className="text-green-700">
              <strong>Luz:</strong> {data.sunlight || "No especificado"}
            </p>
            <p className="text-green-700">
              <strong>Agua:</strong> {data.waterNeed || "No especificado"}
            </p>
          </div>
        </div>
        
        {data.plantingMonths && data.plantingMonths.length > 0 && (
          <div className="mt-4">
            <p className="text-green-700">
              <strong>Plantación:</strong> {data.plantingMonths.join(", ")}
            </p>
          </div>
        )}
        
        {data.harvestMonths && data.harvestMonths.length > 0 && (
          <div className="mt-2">
            <p className="text-green-700">
              <strong>Cosecha:</strong> {data.harvestMonths.join(", ")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HarvestInfoStep;