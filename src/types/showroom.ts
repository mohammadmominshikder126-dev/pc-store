export type ProductCategory = 'Workstations' | 'Mobile & SFF' | 'Displays & GPUs';

export type ShowroomCity = 'Austin' | 'New York' | 'Seattle';

export interface ProductTier {
  id: string;
  label: string;
  priceDelta: number;
  cpu: string;
  memory: string;
  storage: string;
  gpu: string;
  summary: string;
}

export interface ShowroomProduct {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  tagline: string;
  basePrice: number;
  image?: string;
  visualType: 'photo' | 'schematic';
  availabilityTag: string;
  floorLocations: ShowroomCity[];
  warranty: string;
  dimensions: string;
  weight: string;
  tiers: ProductTier[];
}

export interface ConfigOption {
  id: string;
  label: string;
  detail: string;
  price: number;
  wattage: number;
  noiseDba: number;
}

export interface CustomBuildState {
  chassisId: string;
  cpuId: string;
  gpuId: string;
  memoryThermalId: string;
}

export interface SavedCustomBuild {
  id: string;
  name: string;
  config: CustomBuildState;
  totalPrice: number;
  savedAt: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  variantLabel: string;
  specsSummary: string;
  unitPrice: number;
  quantity: number;
  image?: string;
  visualType: 'photo' | 'schematic';
}

export interface ShowroomLocation {
  city: ShowroomCity;
  neighborhood: string;
  address: string;
  phone: string;
  hours: string;
  benchCount: number;
  floorHighlights: string[];
  leadEngineer: string;
}

export interface BenchBooking {
  id: string;
  city: ShowroomCity;
  dateLabel: string;
  timeSlot: string;
  focusArea: string;
  visitorName: string;
  visitorEmail: string;
  createdAt: string;
}
