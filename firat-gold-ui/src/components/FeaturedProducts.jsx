// src/components/FeaturedProducts.jsx
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

// Öne çıkan ürünler için örnek veri
const featuredProducts = [
  { id: 2, name: "Pırlanta Kolye", price: 350, img: "/images/necklace.jpg" },
  { id: 4, name: "Altın Bileklik", price: 150, img: "/images/bracelet.jpg" },
  { id: 9, name: "İnce Bileklik", price: 110, img: "/images/bracelet2.jpg" },
];

export default function FeaturedProducts() {
  const { addToCart } = useContext(CartContext);

  return (
    <section className="container my-5">
      <h2 className="text-center mb-5 fw-bold text-dark">Öne Çıkan Ürünler</h2>
      <div className="row g-4">
        {featuredProducts.map((product) => (
          <div className="col-md-4" key={product.id}>
            <div className="card h-100 featured-card shadow-sm border-0">
              <Link to={`/shop/${product.id}`} className="text-decoration-none">
                <img
                  src={product.img}
                  alt={product.name}
                  className="card-img-top"
                  style={{ height: "400px", objectFit: "cover" }}
                />
              </Link>
              <div className="card-body d-flex flex-column text-center">
                <h5 className="card-title fw-semibold">{product.name}</h5>
                <p className="card-text text-dark fw-bold fs-5">${product.price}</p>
                <div className="mt-auto">
                  <button
                    onClick={() => addToCart(product)}
                    className="btn btn-outline-dark w-100"
                  >
                    Sepete Ekle
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <style>
        {`
        .featured-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .featured-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 16px rgba(0,0,0,0.15) !important;
        }
        `}
      </style>
    </section>
  );
}
