import React from "react";
import FormField from "./FormField";
import type { CreatePlantData, PlantType, Lifespan } from "../../types/Plant";

interface PhysicalInfoStepProps {
  data: Partial<CreatePlantData>;
  onChange: (data: Partial<CreatePlantData>) => void;
}

const PhysicalInfoStep: React.FC<PhysicalInfoStepProps> = ({
  data,
  onChange,
}) => {
  const handleChange = (field: keyof CreatePlantData, value: unknown) => {
    onChange({ [field]: value });
  };

  const plantTypes: { value: PlantType; label: string }[] = [
    { value: "VEGETABLE", label: "Vegetal" },
    { value: "HERB", label: "Hierba" },
    { value: "FRUIT", label: "Fruta" },
    { value: "FLOWER", label: "Flor" },
    { value: "SUCCULENT", label: "Suculenta" },
    { value: "TREE", label: "Árbol" },
    { value: "SHRUB", label: "Arbusto" },
    { value: "VINE", label: "Enredadera" },
    { value: "GRAIN", label: "Grano" },
    { value: "LEGUME", label: "Legumbre" },
  ];

  const lifespanOptions: { value: Lifespan; label: string }[] = [
    { value: "ANNUAL", label: "Anual" },
    { value: "BIENNIAL", label: "Bienal" },
    { value: "PERENNIAL", label: "Perenne" },
  ];

  return (
    <div className="space-y-6">
      {/* Tipo de planta */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tipo de planta *
        </label>
        <select
          value={data.plantType || ""}
          onChange={(e) => handleChange("plantType", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
          required
        >
          <option value="">Selecciona un tipo</option>
          {plantTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      {/* Ciclo de vida */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Ciclo de vida *
        </label>
        <select
          value={data.lifespan || ""}
          onChange={(e) => handleChange("lifespan", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
          required
        >
          <option value="">Selecciona un ciclo</option>
          {lifespanOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Altura máxima */}
      <FormField
        label="Altura máxima (cm)"
        type="number"
        value={data.maxHeight?.toString() || ""}
        onChange={(value) =>
          handleChange("maxHeight", value ? parseFloat(value) : undefined)
        }
        placeholder="150"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Distancia entre plantas */}
        <FormField
          label="Distancia entre plantas (cm)"
          type="number"
          value={data.plantDistance?.toString() || ""}
          onChange={(value) =>
            handleChange("plantDistance", value ? parseFloat(value) : undefined)
          }
          placeholder="30"
        />

        {/* Distancia entre filas */}
        <FormField
          label="Distancia entre surcos (cm)"
          type="number"
          value={data.rowDistance?.toString() || ""}
          onChange={(value) =>
            handleChange("rowDistance", value ? parseFloat(value) : undefined)
          }
          placeholder="60"
        />
      </div>

      {/* Profundidad de plantación */}
      <FormField
        label="Profundidad de plantación (cm)"
        type="number"
        value={data.depth?.toString() || ""}
        onChange={(value) =>
          handleChange("depth", value ? parseFloat(value) : undefined)
        }
        placeholder="2"
      />
    </div>
  );
};

export default PhysicalInfoStep;
