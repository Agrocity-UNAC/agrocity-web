export type PlantType =
  | "VEGETABLE"
  | "HERB"
  | "FRUIT"
  | "FLOWER"
  | "SUCCULENT"
  | "TREE"
  | "SHRUB"
  | "VINE"
  | "GRAIN"
  | "LEGUME";

export type Lifespan = "ANNUAL" | "BIENNIAL" | "PERENNIAL";

export type SunlightNeed =
  | "FULL_SUN"
  | "PARTIAL_SUN"
  | "PARTIAL_SHADE"
  | "FULL_SHADE";

export type WaterNeed = "LOW" | "MODERATE" | "HIGH";

export type Difficulty = "EASY" | "MODERATE" | "HARD";

export interface Plant {
  id: string;
  image: string;
  commonName: string;
  scientificName: string;
  variety: string;
  plantType: PlantType;
  difficulty: Difficulty;
  lifespan: Lifespan;
  sunlight: SunlightNeed;
  waterNeed: WaterNeed;
  harvestable: boolean;
  daysToMaturity: number;
  plantingMonths: string[];
  harvestMonths: string[];
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Temperature {
  minTemp: number;
  maxTemp: number;
}

export interface WateringSchedule {
  frequency: number;
  amount: number;
}

export interface DetailedPlant extends Plant {
  temperature: Temperature;
  wateringSchedule: WateringSchedule;
  isActive: boolean;
  family: string;
  maxHeight: number;
  plantDistance: number;
  rowDistance: number;
  depth: number;
  soilType: string[];
  phRange: string;
  daysToGerminate: number;
  fertilizingFrequency: number;
  prunningRequired: boolean;
  companionPlants: string[];
  incompatiblePlants: string[];
  harvestSize: string;
  storageMethod: string;
  shelfLife: number;
  edibleParts: string[];
  nutritionalInfo: string;
  growingTips: string[];
  commonPests: string[];
  commonDiseases: string[];
}

export interface CreatePlantData {
  image: string;
  commonName: string;
  scientificName: string;
  variety?: string;
  family: string;
  plantType: string;
  maxHeight?: number;
  plantDistance?: number;
  rowDistance?: number;
  depth?: number;
  lifespan: string;
  sunlight: string;
  waterNeed: string;
  soilType: string[];
  phRange: string;
  temperature: {
    minTemp: number;
    maxTemp: number;
  };
  plantingMonths: string[];
  harvestMonths: string[];
  daysToGerminate?: number;
  daysToMaturity?: number;
  wateringSchedule: {
    frequency: number;
    amount: number;
  };
  fertilizingFrequency: number;
  prunningRequired?: boolean;
  companionPlants: string[];
  incompatiblePlants: string[];
  harvestable?: boolean;
  harvestSize?: string;
  storageMethod?: string;
  shelfLife?: number;
  edibleParts: string[];
  nutritionalInfo?: string;
  description?: string;
  growingTips: string[];
  commonPests: string[];
  commonDiseases: string[];
  difficulty: string;
}
