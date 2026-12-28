export type MenuCategory = "Kopi Susu" | "Espresso" | "Non-Kopi" | "Camilan";
export type TemperatureOption = "Dingin" | "Panas";
export type IceLevel = "Normal Ice" | "Less Ice" | "No Ice";
export type SugarLevel = "Normal Sugar" | "Less Sugar" | "No Sugar";

export interface SizeOption {
  id: "regular" | "large";
  label: string;
  priceDelta: number;
}

export interface MenuItem {
  id: string;
  slug: string;
  name: string;
  category: MenuCategory;
  shortDesc: string;
  storyDesc: string;
  tastingNotes: string[];
  basePrice: number;
  isSignature: boolean;
  isBestSeller?: boolean;
  accentColor: string;
  image: string;
  searchKeywords: string[];
  customization: {
    sizes?: SizeOption[];
    temperatures?: TemperatureOption[];
    hasIceLevel: boolean;
    hasSugarLevel: boolean;
  };
}

// Disimpan di localStorage tanpa harga mentah; harga selalu dihitung ulang dari menu.json.
export interface StoredCartItem {
  cartKey: string;
  menuId: string;
  sizeId?: "regular" | "large";
  temperature?: TemperatureOption;
  iceLevel?: IceLevel;
  sugarLevel?: SugarLevel;
  qty: number;
}