"use client";
/* eslint-disable @next/next/no-img-element -- The lightbox displays existing local/imported media at its original proportions. */

import { useMemo, useRef, useState } from "react";
import { ProductObject } from "@/components/ProductObject";
import type { Product } from "@/data/products";
import { getProductMedia } from "@/data/product-media";

type GalleryImage = {
  id: string;
  url: string;
  alt: string;
};

export function ProductGallery({ product }: { product: Product }) {
  const images = useMemo(() => buildGallery(product), [product]);
  const [active, setActive] = useState(0);
  const hasMultiple = images.length > 1;
  const activeImage = images[active] ?? images[0];
  const displayProduct = activeImage ? { ...product, image: activeImage.url } : product;
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const media = getProductMedia(displayProduct);

  function go(direction: 1 | -1) {
    setActive((current) => (current + direction + images.length) % images.length);
  }

  return (
    <div className="product-gallery-widget">
      <div
        className="product-gallery-main"
        onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)}
        onTouchEnd={(event) => {
          if (touchStart == null || !hasMultiple) return;
          const delta = (event.changedTouches[0]?.clientX ?? touchStart) - touchStart;
          if (Math.abs(delta) > 42) go(delta < 0 ? 1 : -1);
          setTouchStart(null);
        }}
        aria-live="polite"
      >
        <ProductObject product={displayProduct} size="large" variant="stack" priority />
        {media.src && <button className="gallery-zoom-trigger" type="button" onClick={() => lightboxRef.current?.showModal()}>Рассмотреть фактуру <span aria-hidden="true">+</span></button>}
        {hasMultiple && (
          <>
            <button className="gallery-arrow prev" onClick={() => go(-1)} type="button" aria-label="Предыдущее фото">‹</button>
            <button className="gallery-arrow next" onClick={() => go(1)} type="button" aria-label="Следующее фото">›</button>
            <div className="gallery-dots">{images.map((image, index) => <button className={active === index ? "active" : ""} key={image.id} onClick={() => setActive(index)} type="button" aria-label={`Показать фото ${index + 1}`} />)}</div>
          </>
        )}
        <span className="gallery-counter">{active + 1}/{images.length}</span>
      </div>
      {hasMultiple && <div className="product-gallery-thumbs" role="group" aria-label="Фотографии материала">{images.map((image, index) => <button key={image.id} type="button" className={active === index ? "active" : ""} aria-pressed={active === index} aria-label={image.alt} onClick={() => setActive(index)}><ProductObject product={{ ...product, image: image.url }} size="compact" /></button>)}</div>}
      <dialog ref={lightboxRef} className="image-lightbox" aria-label={"Фотография: " + product.name}>
        <div className="lightbox-heading"><span>{product.name}</span><button type="button" aria-label="Закрыть фотографию" onClick={() => lightboxRef.current?.close()}>×</button></div>
        {media.src && <img className="lightbox-image" src={media.src} alt={activeImage?.alt ?? product.name} />}
        {hasMultiple && <div className="lightbox-navigation"><button type="button" onClick={() => go(-1)}>Предыдущее фото</button><span>{active + 1} / {images.length}</span><button type="button" onClick={() => go(1)}>Следующее фото</button></div>}
      </dialog>
    </div>
  );
}

function buildGallery(product: Product): GalleryImage[] {
  const urls = [product.image, ...(product.gallery ?? [])].filter(Boolean);
  const unique = Array.from(new Set(urls));
  return unique.length ? unique.map((url, index) => ({
    id: `${product.id}-${index}`,
    url,
    alt: `${product.name} - фото ${index + 1}`,
  })) : [{ id: product.id, url: product.image, alt: product.name }];
}
