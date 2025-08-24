// src/components/BestSellers.jsx
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

// Ana sayfada gösterilecek "En Çok Satan" ürünler.
// Gerçek bir uygulamada bu veriler API'den veya bir veri dosyasından gelmelidir.
const bestSellers = [
  { id: 5, name: "Lüks Saat2", price: 500, img: "/images/pendant.jpg" },
  { id: 1, name: "Altın Yüzük", price: 1200, img: "/images/ring.jpg" },
  { id: 3, name: "Zarif Küpe", price: 900, img: "/images/earrings.jpg" },
  { id: 6, name: "Zümrüt Kolye", price: 1800, img: "/images/necklace.jpg" },
  { id: 7, name: "Gümüş Kolye", price: 200, img: "/images/necklace2.jpg", category: "Kolye" },
  { id: 8, name: "Daire Küpe", price: 80, img: "/images/earrings2.jpg", category: "Küpe" },
];

export default function BestSellers() {
  const { addToCart } = useContext(CartContext);

  return (
    <section className="container my-5">
      <h2 className="text-center mb-5 fw-bold text-dark">En Çok Satanlar</h2>
      <div className="product-scroll-container">
        <div className="d-flex flex-nowrap overflow-auto scrollbar-hidden pb-4">
          {bestSellers.map((product) => (
            <div className="col-md-3 mb-4 mx-2" style={{ minWidth: '250px' }} key={product.id}>
              <div className="card h-100 product-card border-0">
                <Link to={`/shop/${product.id}`} className="text-decoration-none">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="card-img-top"
                    style={{ height: "300px", objectFit: "cover" }}
                  />
                </Link>
                <div className="card-body text-center">
                  <h5 className="card-title fw-normal text-dark">{product.name}</h5>
                  <p className="card-text text-dark fw-bold">${product.price}</p>
                  <div className="overlay">
                    <button
                      onClick={() => addToCart(product)}
                      className="btn btn-outline-dark btn-lg w-100"
                    >
                      Sepete Ekle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>
        {`
        .product-card {
            position: relative;
            overflow: hidden;
            border: 1px solid #e9ecef;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .product-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .product-card .card-img-top {
            transition: opacity 0.3s ease;
        }
        .product-card:hover .card-img-top {
            opacity: 0.9;
        }
        .product-card .overlay {
            position: absolute;
            bottom: -50px;
            left: 0;
            width: 100%;
            transition: bottom 0.3s ease;
            padding: 10px;
        }
        .product-card:hover .overlay {
            bottom: 0;
        }
        .product-card .btn-outline-dark {
            border-color: #343a40;
            color: #343a40;
            transition: all 0.3s ease;
        }
        .product-card .btn-outline-dark:hover {
            background-color: #343a40;
            color: #fff;
        }
        .product-scroll-container {
          overflow-x: auto;
          scrollbar-width: none; /* Firefox için scrollbar'ı gizler */
          -ms-overflow-style: none; /* Internet Explorer ve Edge için */
        }
        .product-scroll-container::-webkit-scrollbar {
          display: none; /* Chrome, Safari ve Opera için */
        }
        `}
      </style>
    </section>
  );
}
