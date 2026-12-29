import { MENU_ITEMS } from "../lib/cart";

export interface SignatureVariant {
  index: number;
  slug: string;
  name: string;
  modelPath: string;
  fallbackImage: string;
  accentIndicator: string;
  shortNote: string;
  price: number;
}

const SIGNATURE_MODEL_SPECS = [
  {
    index: 0,
    slug: "kopi-susu-sedulur",
    modelPath: "/models/kopilur-cup.glb",
    accentIndicator: "#B9382C",
  },
  {
    index: 1,
    slug: "americano",
    modelPath: "/models/kopilur-americano.glb",
    accentIndicator: "#5C4332",
  },
  {
    index: 2,
    slug: "caffe-latte",
    modelPath: "/models/kopilur-caffe-latte.glb",
    accentIndicator: "#8B5E3C",
  },
  {
    index: 3,
    slug: "karamel",
    modelPath: "/models/kopilur-caramel-macchiato.glb",
    accentIndicator: "#9A5218",
  },
  {
    index: 4,
    slug: "black-mont",
    modelPath: "/models/kopilur-black-mont.glb",
    accentIndicator: "#463228",
  },
  {
    index: 5,
    slug: "cappuccino",
    modelPath: "/models/kopilur-cappuccino.glb",
    accentIndicator: "#6E4730",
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
      shortNote: item.shortDesc,
      price: item.basePrice,
    };
  });

export function getSignatureVariantBySlug(
  slug: string
): SignatureVariant | undefined {
  return SIGNATURE_VARIANTS.find((variant) => variant.slug === slug);
}
