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

export const SIGNATURE_VARIANTS: readonly SignatureVariant[] = [
  {
    index: 0,
    slug: "kopi-susu-sedulur",
    name: "Kopi Susu Sedulur",
    modelPath: "/models/kopilur-cup.glb",
    fallbackImage: "/images/menu/kopi-susu-sedulur.webp",
    accentIndicator: "#B9382C",
    shortNote: "Gula aren lembut dengan espresso seimbang",
    price: 20000,
  },
  {
    index: 1,
    slug: "americano",
    name: "Americano",
    modelPath: "/models/kopilur-americano.glb",
    fallbackImage: "/images/menu/americano.webp",
    accentIndicator: "#5C4332",
    shortNote: "Espresso bersih dengan akhir sedikit pahit",
    price: 16000,
  },
  {
    index: 2,
    slug: "caffe-latte",
    name: "Caffe Latte",
    modelPath: "/models/kopilur-caffe-latte.glb",
    fallbackImage: "/images/menu/caffe-latte.webp",
    accentIndicator: "#8B5E3C",
    shortNote: "Espresso lembut dengan susu steamed halus",
    price: 22000,
  },
  {
    index: 3,
    slug: "karamel",
    name: "Karamel",
    modelPath: "/models/kopilur-caramel-macchiato.glb",
    fallbackImage: "/images/menu/karamel.webp",
    accentIndicator: "#9A5218",
    shortNote: "Manis karamel panggang dengan body sedang",
    price: 24000,
  },
  {
    index: 4,
    slug: "black-mont",
    name: "Black Mont",
    modelPath: "/models/kopilur-black-mont.glb",
    fallbackImage: "/images/menu/black-mont.webp",
    accentIndicator: "#463228",
    shortNote: "Dingin segar dengan aroma kopi kuat",
    price: 25000,
  },
  {
    index: 5,
    slug: "cappuccino",
    name: "Cappuccino",
    modelPath: "/models/kopilur-cappuccino.glb",
    fallbackImage: "/images/menu/cappuccino.webp",
    accentIndicator: "#6E4730",
    shortNote: "Espresso seimbang dengan microfoam tebal",
    price: 23000,
  },
] as const;

export function getSignatureVariantBySlug(
  slug: string
): SignatureVariant | undefined {
  return SIGNATURE_VARIANTS.find((variant) => variant.slug === slug);
}
