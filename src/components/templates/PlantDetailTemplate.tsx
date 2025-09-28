import React from "react";
import type { DetailedPlant } from "../../types/Plant";
import Typography from "../atoms/Typography";
import Icon from "../atoms/Icon";
import Button from "../atoms/Button";
import ContentCard from "../molecules/ContentCard";
import DetailItem from "../molecules/DetailItem";
import PlantList from "../molecules/PlantList";
import StatusBadge from "../molecules/StatusBadge";

interface PlantDetailTemplateProps {
  plant: DetailedPlant | null;
  loading: boolean;
  error: string | null;
  onBack: () => void;
}

const PlantDetailTemplate: React.FC<PlantDetailTemplateProps> = ({
  plant,
  loading,
  error,
  onBack,
}) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (error || !plant) {
    return (
      <div className="text-center py-20">
        <Icon
          name="exclamation-triangle"
          className="h-12 w-12 text-red-400 mx-auto mb-4"
        />
        <Typography variant="h3" className="text-red-800 mb-4">
          {error || "No se pudo cargar la planta."}
        </Typography>
        <Button onClick={onBack}>Volver a la lista</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header con imagen */}
      <div className="relative">
        <img
          src={plant.image}
          alt={plant.commonName}
          className="w-full h-48 md:h-64 object-cover rounded-xl shadow-lg"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/placeholder-plant.jpg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent rounded-xl"></div>

        {/* Botón de volver */}
        <Button
          onClick={onBack}
          variant="outline"
          size="sm"
          className="absolute top-4 left-4 bg-white/90 hover:bg-white border-white/50"
        >
          <Icon name="chevron-left" className="h-4 w-4 mr-1" />
        </Button>

        {/* Información principal superpuesta */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            <StatusBadge type="plantType" value={plant.plantType} />
            <StatusBadge type="difficulty" value={plant.difficulty} />
            <StatusBadge type="water" value={plant.waterNeed} />
          </div>
          <Typography variant="h3" className="text-white font-bold mb-1">
            {plant.commonName}
          </Typography>
          <Typography
            variant="body"
            className="text-green-100 italic drop-shadow"
          >
            {plant.scientificName}
          </Typography>
        </div>
      </div>

      {/* Grid principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Descripción */}
          <ContentCard variant="compact">
            <div className="flex items-center gap-2 mb-4">
              <Icon name="search" className="h-5 w-5 text-gray-600" />
              <Typography variant="h4" className="text-gray-900 font-semibold">
                Descripción
              </Typography>
            </div>
            <Typography
              variant="body"
              className="text-gray-700 leading-relaxed"
            >
              {plant.description}
            </Typography>
          </ContentCard>

          {/* Información básica */}
          <ContentCard variant="compact">
            <div className="flex items-center gap-2 mb-4">
              <Icon name="leaf" className="h-5 w-5 text-green-600" />
              <Typography variant="h4" className="text-gray-900 font-semibold">
                Información Básica
              </Typography>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <DetailItem label="Familia" value={plant.family} />
              <DetailItem label="Variedad" value={plant.variety} />
              <DetailItem label="Ciclo de vida" value={plant.lifespan} />
              <DetailItem
                label="Estado"
                value={plant.isActive ? "Activa" : "Inactiva"}
              />
            </div>
          </ContentCard>

          {/* Cultivo y crecimiento */}
          <ContentCard variant="compact">
            <div className="flex items-center gap-2 mb-4">
              <Icon name="chart" className="h-5 w-5 text-blue-600" />
              <Typography variant="h4" className="text-gray-900 font-semibold">
                Cultivo y Crecimiento
              </Typography>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <DetailItem
                label="Altura máxima"
                value={`${plant.maxHeight} cm`}
              />
              <DetailItem
                label="Distancia entre plantas"
                value={`${plant.plantDistance} cm`}
              />
              <DetailItem
                label="Distancia entre filas"
                value={`${plant.rowDistance} cm`}
              />
              <DetailItem
                label="Profundidad siembra"
                value={`${plant.depth} cm`}
              />
              <DetailItem
                label="Días germinación"
                value={`${plant.daysToGerminate} días`}
              />
              <DetailItem
                label="Días madurez"
                value={`${plant.daysToMaturity} días`}
              />
            </div>
          </ContentCard>

          {/* Requerimientos ambientales */}
          <ContentCard variant="compact">
            <div className="flex items-center gap-2 mb-4">
              <Icon name="globe" className="h-5 w-5 text-orange-600" />
              <Typography variant="h4" className="text-gray-900 font-semibold">
                Requerimientos Ambientales
              </Typography>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <DetailItem label="Luz solar" value={plant.sunlight} />
              <DetailItem label="Necesidad de agua" value={plant.waterNeed} />
              <DetailItem label="Rango de pH" value={plant.phRange} />
              <DetailItem
                label="Temperatura mínima"
                value={`${plant.temperature.minTemp}°C`}
              />
              <DetailItem
                label="Temperatura máxima"
                value={`${plant.temperature.maxTemp}°C`}
              />
              <DetailItem
                label="Tipos de suelo"
                value={plant.soilType.join(", ")}
              />
            </div>
          </ContentCard>

          {/* Cosecha y almacenamiento */}
          {plant.harvestable && (
            <ContentCard variant="compact">
              <div className="flex items-center gap-2 mb-4">
                <Icon name="leaf" className="h-5 w-5 text-purple-600" />
                <Typography
                  variant="h4"
                  className="text-gray-900 font-semibold"
                >
                  Cosecha y Almacenamiento
                </Typography>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <DetailItem label="Tamaño cosecha" value={plant.harvestSize} />
                <DetailItem
                  label="Método almacenamiento"
                  value={plant.storageMethod}
                />
                <DetailItem
                  label="Vida útil"
                  value={`${plant.shelfLife} días`}
                />
                <DetailItem
                  label="Partes comestibles"
                  value={plant.edibleParts.join(", ")}
                />
                <DetailItem
                  label="Meses de siembra"
                  value={plant.plantingMonths.join(", ")}
                />
                <DetailItem
                  label="Meses de cosecha"
                  value={plant.harvestMonths.join(", ")}
                />
              </div>
              {plant.nutritionalInfo && (
                <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                  <Typography
                    variant="caption"
                    className="text-green-800 font-medium block mb-1"
                  >
                    Información nutricional:
                  </Typography>
                  <Typography variant="body" className="text-green-700 text-sm">
                    {plant.nutritionalInfo}
                  </Typography>
                </div>
              )}
            </ContentCard>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Cuidados */}
          <ContentCard variant="compact">
            <div className="flex items-center gap-2 mb-4">
              <Icon name="shield" className="h-5 w-5 text-indigo-600" />
              <Typography variant="h4" className="text-gray-900 font-semibold">
                Cuidados
              </Typography>
            </div>
            <div className="space-y-4">
              <DetailItem
                label="Fertilización cada"
                value={`${plant.fertilizingFrequency} días`}
              />
              <DetailItem
                label="Poda requerida"
                value={plant.prunningRequired ? "Sí" : "No"}
              />
              <DetailItem
                label="Frecuencia riego"
                value={`${plant.wateringSchedule.frequency} veces/semana`}
              />
              <DetailItem
                label="Cantidad agua"
                value={`${plant.wateringSchedule.amount}L`}
              />
            </div>
          </ContentCard>

          {/* Plantas compañeras */}
          <PlantList
            title="Plantas Compañeras"
            items={plant.companionPlants}
            icon={{ name: "heart" }}
            variant="companion"
          />

          {/* Plantas incompatibles */}
          <PlantList
            title="Plantas Incompatibles"
            items={plant.incompatiblePlants}
            icon={{ name: "exclamation-triangle" }}
            variant="incompatible"
          />

          {/* Consejos de cultivo */}
          {plant.growingTips.length > 0 && (
            <ContentCard variant="compact">
              <div className="flex items-center gap-2 mb-4">
                <Icon name="leaf" className="h-5 w-5 text-yellow-600" />
                <Typography
                  variant="h4"
                  className="text-gray-900 font-semibold"
                >
                  Consejos de Cultivo
                </Typography>
              </div>
              <ul className="space-y-2">
                {plant.growingTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Icon
                      name="leaf"
                      className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0"
                    />
                    <Typography
                      variant="body"
                      className="text-gray-700 text-sm"
                    >
                      {tip}
                    </Typography>
                  </li>
                ))}
              </ul>
            </ContentCard>
          )}

          {/* Plagas y enfermedades */}
          {(plant.commonPests.length > 0 ||
            plant.commonDiseases.length > 0) && (
            <ContentCard variant="compact">
              <div className="flex items-center gap-2 mb-4">
                <Icon
                  name="exclamation-triangle"
                  className="h-5 w-5 text-red-600"
                />
                <Typography
                  variant="h4"
                  className="text-gray-900 font-semibold"
                >
                  Plagas y Enfermedades
                </Typography>
              </div>
              {plant.commonPests.length > 0 && (
                <div className="mb-4">
                  <Typography
                    variant="caption"
                    className="font-medium text-gray-600 block mb-2"
                  >
                    Plagas comunes:
                  </Typography>
                  <div className="flex flex-wrap gap-1">
                    {plant.commonPests.map((pest, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-orange-100 text-orange-800 rounded text-xs"
                      >
                        {pest}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {plant.commonDiseases.length > 0 && (
                <div>
                  <Typography
                    variant="caption"
                    className="font-medium text-gray-600 block mb-2"
                  >
                    Enfermedades comunes:
                  </Typography>
                  <div className="flex flex-wrap gap-1">
                    {plant.commonDiseases.map((disease, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs"
                      >
                        {disease}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </ContentCard>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlantDetailTemplate;
