import React from "react";
import FormField from "./FormField";
import TagInput from "./TagInput";
import type {
  CreatePlantData,
  SunlightNeed,
  WaterNeed,
} from "../../types/Plant";

interface GrowingRequirementsStepProps {
  data: Partial<CreatePlantData>;
  onChange: (data: Partial<CreatePlantData>) => void;
}

const GrowingRequirementsStep: React.FC<GrowingRequirementsStepProps> = ({
  data,
  onChange,
}) => {
  const handleChange = (field: keyof CreatePlantData, value: unknown) => {
    onChange({ [field]: value });
  };

  const handleTemperatureChange = (
    type: "minTemp" | "maxTemp",
    value: string
  ) => {
    const numValue = value ? parseFloat(value) : 0;
    const currentTemp = data.temperature || { minTemp: 0, maxTemp: 0 };
    onChange({
      temperature: {
        ...currentTemp,
        [type]: numValue,
      },
    });
  };

  const sunlightOptions: { value: SunlightNeed; label: string }[] = [
    { value: "FULL_SUN", label: "Sol completo (6+ horas)" },
    { value: "PARTIAL_SUN", label: "Sol parcial (4-6 horas)" },
    { value: "PARTIAL_SHADE", label: "Sombra parcial (2-4 horas)" },
    { value: "FULL_SHADE", label: "Sombra completa (<2 horas)" },
  ];

  const waterNeedOptions: { value: WaterNeed; label: string }[] = [
    { value: "LOW", label: "Baja - Riego esporádico" },
    { value: "MODERATE", label: "Moderada - Riego regular" },
    { value: "HIGH", label: "Alta - Riego frecuente" },
  ];

  const monthOptions = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  return (
    <div className="space-y-6">
      {/* Necesidad de luz solar */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Necesidad de luz solar *
        </label>
        <select
          value={data.sunlight || ""}
          onChange={(e) => handleChange("sunlight", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
          required
        >
          <option value="">Selecciona la necesidad de luz</option>
          {sunlightOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Necesidad de agua */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Necesidad de agua *
        </label>
        <select
          value={data.waterNeed || ""}
          onChange={(e) => handleChange("waterNeed", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
          required
        >
          <option value="">Selecciona la necesidad de agua</option>
          {waterNeedOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Tipos de suelo - Usando TagInput */}
      <TagInput
        label="Tipos de suelo compatibles"
        value={data.soilType || []}
        onChange={(values) => handleChange("soilType", values)}
        placeholder="Ej: bien drenado, arenoso, arcilloso..."
        required
      />

      {/* Rango de pH */}
      <FormField
        label="Rango de pH del suelo"
        type="text"
        value={data.phRange || ""}
        onChange={(value) => handleChange("phRange", value)}
        placeholder="Ej: 6.0-7.0"
        required
      />

      {/* Rango de temperatura */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Rango de temperatura (°C) *
        </label>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <input
              type="number"
              placeholder="Temp. mínima"
              value={data.temperature?.minTemp?.toString() || ""}
              onChange={(e) =>
                handleTemperatureChange("minTemp", e.target.value)
              }
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
              min="-50"
              max="50"
              required
            />
          </div>
          <div>
            <input
              type="number"
              placeholder="Temp. máxima"
              value={data.temperature?.maxTemp?.toString() || ""}
              onChange={(e) =>
                handleTemperatureChange("maxTemp", e.target.value)
              }
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
              min="-50"
              max="50"
              required
            />
          </div>
        </div>
      </div>

      {/* Meses de plantación */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Meses de plantación *
        </label>
        <div className="grid grid-cols-3 gap-2">
          {monthOptions.map((month) => (
            <label key={month} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={data.plantingMonths?.includes(month) || false}
                onChange={(e) => {
                  const currentMonths = data.plantingMonths || [];
                  if (e.target.checked) {
                    onChange({ plantingMonths: [...currentMonths, month] });
                  } else {
                    onChange({
                      plantingMonths: currentMonths.filter((m) => m !== month),
                    });
                  }
                }}
                className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
              />
              <span className="text-sm text-gray-700">{month}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Meses de cosecha */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Meses de cosecha *
        </label>
        <div className="grid grid-cols-3 gap-2">
          {monthOptions.map((month) => (
            <label key={month} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={data.harvestMonths?.includes(month) || false}
                onChange={(e) => {
                  const currentMonths = data.harvestMonths || [];
                  if (e.target.checked) {
                    onChange({ harvestMonths: [...currentMonths, month] });
                  } else {
                    onChange({
                      harvestMonths: currentMonths.filter((m) => m !== month),
                    });
                  }
                }}
                className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
              />
              <span className="text-sm text-gray-700">{month}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Días para germinar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          label="Días para germinar"
          type="number"
          value={data.daysToGerminate?.toString() || ""}
          onChange={(value) =>
            handleChange("daysToGerminate", value ? parseInt(value) : undefined)
          }
          placeholder="7"
        />

        {/* Días hasta madurez */}
        <FormField
          label="Días hasta madurez"
          type="number"
          value={data.daysToMaturity?.toString() || ""}
          onChange={(value) =>
            handleChange("daysToMaturity", value ? parseInt(value) : undefined)
          }
          placeholder="75"
        />
      </div>
    </div>
  );
};

export default GrowingRequirementsStep;
