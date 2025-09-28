import React from "react";
import CreatePlantTemplate from "../components/templates/CreatePlantTemplate";
import DashboardLayout from "../components/organisms/DashboardLayout";

const CreatePlantPage: React.FC = () => {
  return (
    <DashboardLayout>
      <CreatePlantTemplate />
    </DashboardLayout>
  );
};

export default CreatePlantPage;
