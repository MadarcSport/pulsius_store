import React, { useState } from "react";

function ProductCard({ product }) {
  const [mainImage, setMainImage] = useState(product.defaultImage);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="gallery">
      <div
        className="main-image"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={isHovered ? product.hoverImage : mainImage}
          alt={product.title}
        />
      </div>

      <div className="thumbnails">
        {product.thumbnails.map((thumb, index) => (
          <img
            key={index}
            src={thumb.src}
            alt={thumb.alt}
            onClick={() => setMainImage(thumb.src)}
          />
        ))}
      </div>

      <div className="product-info">
        <p className="title">{product.title}</p>
        <p className="description">{product.description}</p>
        <p className="price">{product.price}</p>
        <div className="container">
          <button className="button">Add to cart</button>
        </div>
      </div>
    </div>
  );
}

// Usage example:
// const citrusMatchaTea = {
//   defaultImage: "img/NewCanBack001.jpg",
//   hoverImage: "https://raw.githubusercontent.com/MadarcSport/pulsius/79342eb31f1fd31d15931c222c596182fd92254d/Can-pulsius-steam-001.gif",
//   title: "Citrus & Matcha Tea",
//   price: "$16.99",
//   description: "Bright citrus lifts the earthy flavor of matcha.",
//   thumbnails: [
//     { src: "img/NewCanBack001.jpg", alt: "Product 1" },
//     { src: "img/citrus0101.jpg", alt: "Product 1" },
//     { src: "img/holdingCitrus1.jpg", alt: "Product 1" },
//   ],
// };
//
// <ProductCard product={citrusMatchaTea} />

export default ProductCard;
