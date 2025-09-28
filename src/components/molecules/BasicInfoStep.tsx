import React from "react";
import FormField from "./FormField";
import type { CreatePlantData } from "../../types/Plant";

interface BasicInfoStepProps {
  data: Partial<CreatePlantData>;
  onChange: (data: Partial<CreatePlantData>) => void;
}

const BasicInfoStep: React.FC<BasicInfoStepProps> = ({ data, onChange }) => {
  const handleChange = (field: keyof CreatePlantData, value: unknown) => {
    onChange({ [field]: value });
  };

  return (
    <div className="space-y-6">
      <FormField
        label="URL de la imagen"
        type="url"
        value={data.image || ""}
        onChange={(value) => handleChange("image", value)}
        placeholder="https://ejemplo.com/imagen.jpg"
        required
      />

      <FormField
        label="Nombre común"
        type="text"
        value={data.commonName || ""}
        onChange={(value) => handleChange("commonName", value)}
        placeholder="Ej: Tomate"
        required
      />

      <FormField
        label="Nombre científico"
        type="text"
        value={data.scientificName || ""}
        onChange={(value) => handleChange("scientificName", value)}
        placeholder="Ej: Solanum lycopersicum"
        required
      />

      <FormField
        label="Variedad"
        type="text"
        value={data.variety || ""}
        onChange={(value) => handleChange("variety", value)}
        placeholder="Ej: Cherry"
      />

      <FormField
        label="Familia"
        type="text"
        value={data.family || ""}
        onChange={(value) => handleChange("family", value)}
        placeholder="Ej: Solanaceae"
        required
      />
    </div>
  );
};

export default BasicInfoStep;
