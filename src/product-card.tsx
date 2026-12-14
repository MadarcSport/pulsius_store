"use client";

import { useState } from "react";
import AddToCartButton from "./button";
import type { Product } from "./products";

const demoRating = 4.6;
const demoReviewCount = 35;
const ratingStars = "★★★★★";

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
                console.error(
                  `Failed to load product video: ${product.loopImage?.src}`,
                );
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
            className={
              mainImage.src === image.src ? "thumbnail-active" : undefined
            }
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
        <p className="product-rating">
          <span className="product-rating-stars" aria-hidden="true">
            <span>{ratingStars}</span>
            <span
              className="product-rating-stars-filled"
              style={{ width: `${(demoRating / 5) * 100}%` }}
            >
              {ratingStars}
            </span>
          </span>
          <strong>{demoRating}</strong>
          <span aria-label={`${demoReviewCount} 条评价`}>({demoReviewCount})</span>
        </p>
        <p className="description">{product.description}</p>
        <div className="product-actions">
          <p className="price">{product.price}</p>
          <AddToCartButton>加入购物车</AddToCartButton>
        </div>
      </div>
    </article>
  );
}
