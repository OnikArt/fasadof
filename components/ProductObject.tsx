import type { Product } from "@/data/products";
import { getProductMedia } from "@/data/product-media";

export function ProductObject({
  product,
  size = "default",
  variant = "module",
  priority = false,
}: {
  product: Product;
  size?: "default" | "large" | "compact";
  variant?: "module" | "slab" | "stack";
  priority?: boolean;
}) {
  const media = getProductMedia(product);
  return (
    <div className={`product-object ${product.texture} size-${size} ${variant}`} aria-label={product.name}>
      {/* Imported media has unknown dimensions and is served by the local media route. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {media.src && <img className="product-object-image" src={media.src} srcSet={media.srcSet} sizes={size === "large" ? "(max-width: 767px) 100vw, 65vw" : "(max-width: 767px) 50vw, 33vw"} alt={product.name} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" />}
      {!media.src && <span className="product-media-placeholder">Фотографию материала уточнит менеджер</span>}
    </div>
  );
}
