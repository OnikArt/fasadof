import type { Product } from "@/data/products";

const mediaByTexture: Record<string, string> = {
  moonlite: "enamel", glass: "glass", stone: "stone", fenix: "hero",
  pet: "enamel", wood: "wood", beton: "concrete", veneer: "wood",
  pvc: "hero", enamel: "enamel", compact: "stone", dsp: "wood",
};
const originalByTexture: Record<string, string> = {
  moonlite: "pet-facades", glass: "glass-facades", stone: "dark-stone",
  fenix: "mdf-facades", pet: "pet-facades", wood: "walnut-veneer",
  beton: "concrete-facades", veneer: "walnut-veneer", pvc: "mdf-facades",
  enamel: "pet-facades", compact: "dark-stone", dsp: "walnut-veneer",
  quartz: "light-stone",
};

/** Imported product media always takes precedence over existing illustrative media. */
export function getProductMedia(product: Product) {
  if (product.image.startsWith("/") || product.image.startsWith("https://")) {
    return { src: product.image, srcSet: undefined };
  }
  const media = mediaByTexture[product.texture];
  if (media) {
    const large = media === "hero" ? 1536 : 1100;
    return { src: `/images/editorial/${media}-${large}.webp`, srcSet: `/images/editorial/${media}-640.webp 640w, /images/editorial/${media}-${large}.webp ${large}w` };
  }
  const original = originalByTexture[product.texture];
  return { src: original ? `/images/products/${original}.jpg` : undefined, srcSet: undefined };
}
