import type { BrewMethod, GrindOption, Product } from "../types/product";

export type TastePreference = "segar" | "seimbang" | "pekat";

export interface BrewRecipe {
  method: BrewMethod;
  cups: number;
  coffeeGrams: number;
  waterMl: number;
  tempCelsius: number;
  duration: string;
  grindGuide: GrindOption;
  tip: string;
}

const BREW_CONFIG: Record<
  BrewMethod,
  { ratio: number; waterPerCup: number; temp: number; duration: string; grind: GrindOption; tip: string }
> = {
  V60: {
    ratio: 15,
    waterPerCup: 180,
    temp: 92,
    duration: "2:45 menit",
    grind: "Giling Sedang",
    tip: "Blooming 30 detik dengan air 2x berat kopi sebelum tuang perlahan memutar.",
  },
  Tubruk: {
    ratio: 13,
    waterPerCup: 150,
    temp: 95,
    duration: "4:00 menit",
    grind: "Giling Halus",
    tip: "Diamkan 3–4 menit agar ampas mengendap alami sebelum diseruput.",
  },
  "Kopi Susu": {
    ratio: 8,
    waterPerCup: 80,
    temp: 93,
    duration: "3:00 menit",
    grind: "Giling Halus",
    tip: "Ekstrak kental lalu tuang ke 120 ml susu dingin + es batu dan gula aren sesuai selera.",
  },
  "French Press": {
    ratio: 14,
    waterPerCup: 200,
    temp: 93,
    duration: "4:00 menit",
    grind: "Giling Kasar",
    tip: "Aduk sekali di menit pertama, lalu tekan plunger perlahan tanpa memaksa.",
  },
};

export function calculateBrewRecipe(method: BrewMethod, cups: number): BrewRecipe {
  const safeCups = Math.max(1, Math.min(6, Math.round(cups)));
  const cfg = BREW_CONFIG[method];
  const waterMl = cfg.waterPerCup * safeCups;
  const coffeeGrams = Math.round(waterMl / cfg.ratio);

  return {
    method,
    cups: safeCups,
    coffeeGrams,
    waterMl,
    tempCelsius: cfg.temp,
    duration: cfg.duration,
    grindGuide: cfg.grind,
    tip: cfg.tip,
  };
}

export function recommendProducts(
  products: Product[],
  taste: TastePreference,
  method: BrewMethod
): Product[] {
  const scored = products.map((product) => {
    let score = 0;

    if (product.recommendedBrew.includes(method)) score += 3;

    if (taste === "segar") {
      score += product.acidity * 1.4 - product.bitterness * 0.6;
    } else if (taste === "pekat") {
      score += product.body * 1.2 + product.bitterness * 1.2 - product.acidity * 0.6;
    } else {
      const balance =
        5 -
        Math.abs(product.acidity - 3) -
        Math.abs(product.bitterness - 2.5) +
        product.body * 0.4;
      score += balance * 1.2;
    }

    return { product, score };
  });

  return scored
    .sort((a, b) => {
      const aMatch = a.product.recommendedBrew.includes(method) ? 1 : 0;
      const bMatch = b.product.recommendedBrew.includes(method) ? 1 : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
      return b.score - a.score;
    })
    .map((entry) => entry.product);
}
