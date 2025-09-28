import { BrowserRouter, Routes, Route } from "react-router";
import IndexPage from "../pages/index.page";
import LoginPage from "../pages/login.page";
import DashboardPage from "../pages/dashboard.page";
import AuthProvider from "../components/providers/AuthProvider";
import ProtectedRoute from "../components/guards/ProtectedRoute";
import PublicRoute from "../components/guards/PublicRoute";
import PlantsPage from "../pages/plants.page";
import PlantDetailPage from "../pages/plant-detail.page";
import CreatePlantPage from "../pages/create-plant.page";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Rutas públicas - accesibles sin autenticación */}
          <Route path="/" element={<IndexPage />} />

          {/* Rutas solo para usuarios NO autenticados */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />

          {/* Rutas protegidas - requieren autenticación */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/plants"
            element={
              <ProtectedRoute>
                <PlantsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/plants/create"
            element={
              <ProtectedRoute>
                <CreatePlantPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/plants/:id"
            element={
              <ProtectedRoute>
                <PlantDetailPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default AppRoutes;
