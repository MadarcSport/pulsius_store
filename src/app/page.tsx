import Link from "next/link";
import { ProductCard } from "../product-card";
import { products } from "../products";

function VideoBanner({ src }: { src: string }) {
  return (
    <div className="banner">
      <video autoPlay muted loop playsInline>
        <source src={src} type="video/mp4" />
      </video>
      <div className="overlay" />
      <div className="banner-text">Reboot Yourself</div>
    </div>
  );
}

export default function StorePage() {
  return (
    <>
      <nav className="top-menu">
        <ul>
          <li>
            <Link href="/">Store</Link>
          </li>
        </ul>
      </nav>
      <main>
        <VideoBanner src="/img/top-new-banner-pulsius-grey.mp4" />
        <h1 style={{ textAlign: "center" }}>My Store</h1>
        <div className="gallery-grid">
          {products.map((product) => (
            <ProductCard key={product.title} product={product} />
          ))}
        </div>
        {/* <section className="image-text-section">
          <div className="image-container">
            <img
              src="/img/holdingCitrus3bis.jpg"
              alt="Citrus & Matcha Tea in hand"
            />
            <div className="overlay" />
          </div>
          <div className="text-container">
            <h2>Your Heading Here</h2>
            <p>
              This is some descriptive text about the image. You can include
              multiple paragraphs or even lists.
            </p>
            <p>
              Add more details, features, or anything relevant to your section.
            </p>
          </div>
        </section> */}
        {/* <div className="banner">
          <img src="/img/topBannerStore01.jpg" alt="Top Banner" />
          <div className="banner-text">.</div>
        </div> */}
      </main>
    </>
  );
}
