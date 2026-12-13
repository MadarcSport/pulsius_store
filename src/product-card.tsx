"use client";

import { useState } from "react";
import AddToCartButton from "./button";
import type { Product } from "./products";

export function ProductCard({ product }: { product: Product }) {
  const [mainImage, setMainImage] = useState(product.defaultImage);

  return (
    <article className="gallery" lang="zh-Hans" aria-label={product.title}>
      <div className="main-image">
        <img className="default" src={mainImage.src} alt={mainImage.alt} />
        {product.loopImage ? (
          mainImage.src === product.defaultImage.src && (
            <video
              className="loop"
              src={product.loopImage.src}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
              onError={(event) => {
                console.error(`Failed to load product video: ${product.loopImage?.src}`);
                event.currentTarget.hidden = true;
              }}
            />
          )
        ) : (
          <img className="hover" src={product.hoverImage.src} alt="" />
        )}
      </div>
      <div className="thumbnails">
        {product.thumbnails.map((image) => (
          <button
            key={image.src}
            type="button"
            className={mainImage.src === image.src ? "thumbnail-active" : undefined}
            aria-label={`显示${image.alt}`}
            aria-pressed={mainImage.src === image.src}
            onClick={() => setMainImage(image)}
          >
            <img src={image.src} alt="" />
          </button>
        ))}
      </div>
      <div className="product-info">
        <h2 className="title">{product.title}</h2>
        <p className="description">{product.description}</p>
        <div className="product-actions">
          <p className="price">{product.price}</p>
          <AddToCartButton>加入购物车</AddToCartButton>
        </div>
      </div>
    </article>
  );
}
