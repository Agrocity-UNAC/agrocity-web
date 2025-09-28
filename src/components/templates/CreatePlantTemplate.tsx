import React from "react";
import ContentCard from "../molecules/ContentCard";
import ProgressBar from "../atoms/ProgressBar";
import StepNavigation from "../molecules/StepNavigation";
import BasicInfoStep from "../molecules/BasicInfoStep";
import PhysicalInfoStep from "../molecules/PhysicalInfoStep";
import GrowingRequirementsStep from "../molecules/GrowingRequirementsStep";
import CareInfoStep from "../molecules/CareInfoStep";
import HarvestInfoStep from "../molecules/HarvestInfoStep";
import { useCreatePlantForm } from "../../hooks/useCreatePlantForm";

const CreatePlantTemplate: React.FC = () => {
  const {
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
    isFirstStep,
    isLastStep,
    progress,
  } = useCreatePlantForm();

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return <BasicInfoStep data={formData} onChange={updateFormData} />;
      case 1:
        return <PhysicalInfoStep data={formData} onChange={updateFormData} />;
      case 2:
        return (
          <GrowingRequirementsStep data={formData} onChange={updateFormData} />
        );
      case 3:
        return <CareInfoStep data={formData} onChange={updateFormData} />;
      case 4:
        return <HarvestInfoStep data={formData} onChange={updateFormData} />;
      default:
        return <div>Paso no encontrado</div>;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <ContentCard
        title="Crear Nueva Planta 🌱"
        subtitle={`${steps[currentStep].title} - ${steps[currentStep].description}`}
        variant="compact"
      >
        <ProgressBar progress={progress} className="mt-4" />
      </ContentCard>

      {/* Form Content */}
      <ContentCard>
        <div className="mt-8 space-y-8">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {renderStepContent()}

          <StepNavigation
            steps={steps}
            currentStep={currentStep}
            onStepClick={goToStep}
            onNext={nextStep}
            onPrev={prevStep}
            onCancel={cancelForm}
            onSubmit={submitForm}
            isFirstStep={isFirstStep}
            isLastStep={isLastStep}
            isSubmitting={creating}
          />
        </div>
      </ContentCard>
    </div>
  );
};

export default CreatePlantTemplate;
