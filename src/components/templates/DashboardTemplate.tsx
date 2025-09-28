import Typography from "../atoms/Typography";
import Button from "../atoms/Button";
import PageLayout from "../organisms/PageLayout";
import { useAuthStore } from "../../store/authStore";

const DashboardTemplate = () => {
  const { user } = useAuthStore();

  return (
    <PageLayout
      title="¡Bienvenido a tu Dashboard! 🎉"
      subtitle="Has iniciado sesión correctamente"
      cardVariant="centered"
    >
      {user && (
        <div className="bg-green-50 p-6 rounded-lg mb-8">
          <Typography variant="h3" className="mb-4 text-green-800">
            Información del Usuario
          </Typography>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Typography
                variant="body"
                className="font-semibold text-gray-700"
              >
                ID de Usuario:
              </Typography>
              <Typography variant="body" className="text-gray-600">
                {user.userId}
              </Typography>
            </div>
            <div>
              <Typography
                variant="body"
                className="font-semibold text-gray-700"
              >
                Nombre:
              </Typography>
              <Typography variant="body" className="text-gray-600">
                {user.name}
              </Typography>
            </div>
            <div>
              <Typography
                variant="body"
                className="font-semibold text-gray-700"
              >
                Email:
              </Typography>
              <Typography variant="body" className="text-gray-600">
                {user.email}
              </Typography>
            </div>
            <div>
              <Typography
                variant="body"
                className="font-semibold text-gray-700"
              >
                Rol:
              </Typography>
              <Typography variant="body" className="text-gray-600">
                {user.role}
              </Typography>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="outline" onClick={() => window.location.reload()}>
          Recargar Página
        </Button>
      </div>
    </PageLayout>
  );
};

export default DashboardTemplate;
