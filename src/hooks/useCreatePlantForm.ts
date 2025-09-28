import { useState } from "react";
import { useNavigate } from "react-router";
import { usePlantsStore } from "../store/plantsStore";
import type { CreatePlantData } from "../types/Plant";

interface FormStep {
  id: string;
  title: string;
  description: string;
}

export const useCreatePlantForm = () => {
  const navigate = useNavigate();
  const { createPlant, creating, error, clearError } = usePlantsStore();

  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<CreatePlantData>>({
    image: "",
    commonName: "",
    scientificName: "",
    variety: "",
    family: "",
    plantType: "",
    maxHeight: undefined,
    plantDistance: undefined,
    rowDistance: undefined,
    depth: undefined,
    lifespan: "",
    sunlight: "",
    waterNeed: "",
    soilType: [],
    phRange: "",
    temperature: {
      minTemp: 0,
      maxTemp: 0,
    },
    plantingMonths: [],
    harvestMonths: [],
    daysToGerminate: undefined,
    daysToMaturity: undefined,
    wateringSchedule: {
      frequency: 1,
      amount: 0.1,
    },
    fertilizingFrequency: 1,
    prunningRequired: false,
    companionPlants: [],
    incompatiblePlants: [],
    harvestable: true,
    harvestSize: "",
    storageMethod: "",
    shelfLife: undefined,
    edibleParts: [],
    nutritionalInfo: "",
    description: "",
    growingTips: [],
    commonPests: [],
    commonDiseases: [],
    difficulty: "",
  });

  const steps: FormStep[] = [
    {
      id: "basic",
      title: "Información Básica",
      description: "Datos fundamentales de la planta",
    },
    {
      id: "physical",
      title: "Características Físicas",
      description: "Propiedades físicas y espaciales",
    },
    {
      id: "growing",
      title: "Requerimientos de Cultivo",
      description: "Condiciones necesarias para el crecimiento",
    },
    {
      id: "care",
      title: "Cuidados Específicos",
      description: "Rutinas de mantenimiento",
    },
    {
      id: "harvest",
      title: "Información de Cosecha",
      description: "Detalles sobre la cosecha y almacenamiento",
    },
  ];

  const updateFormData = (stepData: Partial<CreatePlantData>) => {
    setFormData((prev) => ({ ...prev, ...stepData }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const goToStep = (step: number) => {
    if (step >= 0 && step < steps.length) {
      setCurrentStep(step);
    }
  };

  const submitForm = async () => {
    try {
      clearError();
      const result = await createPlant(formData as CreatePlantData);
      if (result) {
        navigate("/plants");
        return true;
      }
      return false;
    } catch (err) {
      console.log(err);

      return false;
    }
  };

  const cancelForm = () => {
    navigate("/plants");
  };

  return {
    currentStep,
    steps,
    formData,
    creating,
    error,
    updateFormData,
    nextStep,
    prevStep,
    goToStep,
    submitForm,
    cancelForm,
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === steps.length - 1,
    progress: ((currentStep + 1) / steps.length) * 100,
  };
};
