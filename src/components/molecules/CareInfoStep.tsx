import React from "react";
import FormField from "./FormField";
import TagInput from "./TagInput";
import type { CreatePlantData } from "../../types/Plant";

interface CareInfoStepProps {
  data: Partial<CreatePlantData>;
  onChange: (data: Partial<CreatePlantData>) => void;
}

const CareInfoStep: React.FC<CareInfoStepProps> = ({ data, onChange }) => {
  const handleChange = (field: keyof CreatePlantData, value: unknown) => {
    onChange({ [field]: value });
  };

  const handleWateringScheduleChange = (
    type: "frequency" | "amount",
    value: string
  ) => {
    const numValue = value ? parseFloat(value) : 0;
    const currentSchedule = data.wateringSchedule || { frequency: 1, amount: 0.1 };
    onChange({
      wateringSchedule: {
        ...currentSchedule,
        [type]: numValue,
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Horario de riego */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Horario de riego *
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">
              Frecuencia (veces por semana)
            </label>
            <input
              type="number"
              placeholder="3"
              value={data.wateringSchedule?.frequency?.toString() || ""}
              onChange={(e) =>
                handleWateringScheduleChange("frequency", e.target.value)
              }
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
              min="1"
              max="14"
              step="1"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">
              Cantidad (litros por riego)
            </label>
            <input
              type="number"
              placeholder="0.5"
              value={data.wateringSchedule?.amount?.toString() || ""}
              onChange={(e) =>
                handleWateringScheduleChange("amount", e.target.value)
              }
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
              min="0.1"
              max="10"
              step="0.1"
              required
            />
          </div>
        </div>
      </div>

      {/* Frecuencia de fertilización */}
      <FormField
        label="Frecuencia de fertilización (veces al mes)"
        type="number"
        value={data.fertilizingFrequency?.toString() || ""}
        onChange={(value) =>
          handleChange("fertilizingFrequency", value ? parseInt(value) : 1)
        }
        placeholder="2"
        required
      />

      {/* Requiere poda */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Requiere poda
        </label>
        <div className="flex items-center space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="prunningRequired"
              checked={data.prunningRequired === true}
              onChange={() => handleChange("prunningRequired", true)}
              className="w-4 h-4 text-green-600 border-gray-300 focus:ring-green-500"
            />
            <span className="ml-2 text-sm text-gray-700">Sí</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="prunningRequired"
              checked={data.prunningRequired === false}
              onChange={() => handleChange("prunningRequired", false)}
              className="w-4 h-4 text-green-600 border-gray-300 focus:ring-green-500"
            />
            <span className="ml-2 text-sm text-gray-700">No</span>
          </label>
        </div>
      </div>

      {/* Plantas compañeras */}
      <TagInput
        label="Plantas compañeras"
        value={data.companionPlants || []}
        onChange={(values) => handleChange("companionPlants", values)}
        placeholder="Ej: albahaca, caléndula, zanahoria..."
      />

      {/* Plantas incompatibles */}
      <TagInput
        label="Plantas incompatibles"
        value={data.incompatiblePlants || []}
        onChange={(values) => handleChange("incompatiblePlants", values)}
        placeholder="Ej: nuez, hinojo, apio..."
      />

      {/* Consejos de cultivo */}
      <TagInput
        label="Consejos de cultivo"
        value={data.growingTips || []}
        onChange={(values) => handleChange("growingTips", values)}
        placeholder="Ej: mantener suelo húmedo, proteger de heladas..."
      />

      {/* Plagas comunes */}
      <TagInput
        label="Plagas comunes"
        value={data.commonPests || []}
        onChange={(values) => handleChange("commonPests", values)}
        placeholder="Ej: pulgón, mosca blanca, gusano..."
      />

      {/* Enfermedades comunes */}
      <TagInput
        label="Enfermedades comunes"
        value={data.commonDiseases || []}
        onChange={(values) => handleChange("commonDiseases", values)}
        placeholder="Ej: mildiu, oídio, podredumbre..."
      />

      {/* Nivel de dificultad */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Nivel de dificultad *
        </label>
        <select
          value={data.difficulty || ""}
          onChange={(e) => handleChange("difficulty", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
          required
        >
          <option value="">Selecciona el nivel de dificultad</option>
          <option value="EASY">Fácil - Ideal para principiantes</option>
          <option value="MODERATE">Moderado - Requiere experiencia básica</option>
          <option value="HARD">Difícil - Solo para expertos</option>
        </select>
      </div>
    </div>
  );
};

export default CareInfoStep;