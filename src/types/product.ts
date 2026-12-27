export type CoffeeSpecies = "Arabika" | "Robusta" | "Liberika";
export type CoffeeProcess = "Giling Basah" | "Natural" | "Honey" | "Full Wash";
export type RoastLevel = "Light" | "Medium" | "Dark";
export type BrewMethod = "Tubruk" | "V60" | "Kopi Susu" | "French Press";
export type GrindOption = "Biji Utuh" | "Giling Kasar" | "Giling Sedang" | "Giling Halus";

export interface ProductWeight {
  label: string;
  grams: number;
  price: number;
}

export interface ExplodeLayer {
  label: string;
  title: string;
  detail: string;
  image?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  regionShort: string;
  origin: string;
  altitude: string;
  species: CoffeeSpecies;
  process: CoffeeProcess;
  roastLevel: RoastLevel;
  tastingNotes: string[];
  acidity: 1 | 2 | 3 | 4 | 5;
  body: 1 | 2 | 3 | 4 | 5;
  bitterness: 1 | 2 | 3 | 4 | 5;
  accentColor: string;
  basePrice: number;
  weights: ProductWeight[];
  image?: string;
  explodeLayers: ExplodeLayer[];
  recommendedBrew: BrewMethod[];
  story: string;
  farmerNote: string;
  isFeatured?: boolean;
  badge?: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  origin: string;
  accentColor: string;
  weightLabel: string;
  grams: number;
  grind: GrindOption;
  unitPrice: number;
  qty: number;
}
