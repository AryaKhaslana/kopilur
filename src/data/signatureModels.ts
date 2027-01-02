import { MENU_ITEMS } from "../lib/cart";

export interface SignatureVariant {
  index: number;
  slug: string;
  name: string;
  modelPath: string;
  fallbackImage: string;
  accentIndicator: string;
  stageBg: string;
  archBg: string;
  tastingNotes: readonly string[];
  shortNote: string;
  price: number;
}

const SIGNATURE_MODEL_SPECS = [
  {
    index: 0,
    slug: "kopi-susu-sedulur",
    modelPath: "/models/kopilur-cup.glb",
    accentIndicator: "#B9382C",
    stageBg: "#1b1411",
    archBg: "#251c17",
  },
  {
    index: 1,
    slug: "americano",
    modelPath: "/models/kopilur-americano.glb",
    accentIndicator: "#5C4332",
    stageBg: "#11100f",
    archBg: "#191716",
  },
  {
    index: 2,
    slug: "caffe-latte",
    modelPath: "/models/kopilur-caffe-latte.glb",
    accentIndicator: "#8B5E3C",
    stageBg: "#211a14",
    archBg: "#2c221b",
  },
  {
    index: 3,
    slug: "karamel",
    modelPath: "/models/kopilur-caramel-macchiato.glb",
    accentIndicator: "#9A5218",
    stageBg: "#24170e",
    archBg: "#301f13",
  },
  {
    index: 4,
    slug: "black-mont",
    modelPath: "/models/kopilur-black-mont.glb",
    accentIndicator: "#463228",
    stageBg: "#141614",
    archBg: "#1c201c",
  },
  {
    index: 5,
    slug: "cappuccino",
    modelPath: "/models/kopilur-cappuccino.glb",
    accentIndicator: "#6E4730",
    stageBg: "#1e1714",
    archBg: "#281f1a",
  },
] as const;

export const SIGNATURE_VARIANTS: readonly SignatureVariant[] =
  SIGNATURE_MODEL_SPECS.map((spec) => {
    const item = MENU_ITEMS.find((entry) => entry.slug === spec.slug);
    if (!item) {
      throw new Error(`Signature menu item missing in menu.json: ${spec.slug}`);
    }
    return {
      ...spec,
      name: item.name,
      fallbackImage: item.image,
      tastingNotes: item.tastingNotes,
      shortNote: item.shortDesc,
      price: item.basePrice,
    };
  });

export function getSignatureVariantBySlug(
  slug: string
): SignatureVariant | undefined {
  return SIGNATURE_VARIANTS.find((variant) => variant.slug === slug);
}
