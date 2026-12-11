import { ProductObject } from "@/components/ProductObject";
import { formatPrice, productCategories, type Product } from "@/data/products";

export function ProductCard({
  product,
  featured = false,
  onClick,
  headingLevel = 3,
}: {
  product: Product;
  featured?: boolean;
  onClick?: () => void;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className={`product-card${featured ? " featured" : ""}`}>
      <a href={`/catalog/${product.slug}`} onClick={onClick}>
        <div className="card-media">
          <ProductObject product={product} size={featured ? "large" : "default"} />
        </div>
        <div className="card-body">
          <p className="card-meta">{productCategories[product.category]} / {product.material}</p>
          <Heading className="card-title">{product.name}</Heading>
          <p>{product.features?.slice(0, 2).join(" · ") ?? product.description}</p>
        </div>
        <div className="card-footer">
          <strong>{formatPrice(product)}</strong>
          <span>Подробнее</span>
        </div>
      </a>
    </article>
  );
}
