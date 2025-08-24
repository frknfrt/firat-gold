// src/pages/Shop.jsx
import React, { useState, useEffect, useContext } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faShoppingCart, faStar } from "@fortawesome/free-solid-svg-icons";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

// Ürünler, bu verileri bir API'den alacağınız zaman değiştirebilirsiniz.
const products = [
  { id: 1, name: "Minimalist Yüzük", price: 120, img: "/images/ring.jpg", category: "Yüzük" },
  { id: 2, name: "Pırlanta Kolye", price: 350, img: "/images/necklace.jpg", category: "Kolye" },
  { id: 3, name: "Zarif Küpe", price: 90, img: "/images/earrings.jpg", category: "Küpe" },
  { id: 4, name: "Altın Bileklik", price: 150, img: "/images/bracelet.jpg", category: "Bileklik" },
  { id: 5, name: "Lüks Saat", price: 500, img: "/images/pendant.jpg", category: "Saat" },
  { id: 6, name: "Tektaş Pırlanta", price: 650, img: "/images/ring2.jpg", category: "Yüzük" },
  { id: 7, name: "Gümüş Kolye", price: 200, img: "/images/necklace2.jpg", category: "Kolye" },
  { id: 8, name: "Daire Küpe", price: 80, img: "/images/earrings2.jpg", category: "Küpe" },
  { id: 9, name: "İnce Bileklik", price: 110, img: "/images/bracelet2.jpg", category: "Bileklik" },
  { id: 10, name: "Klasik Saat", price: 420, img: "/images/watch.jpg", category: "Saat" },
  { id: 11, name: "İsimli Kolye", price: 280, img: "/images/necklace3.jpg", category: "Kolye" },
  { id: 12, name: "Taşlı Yüzük", price: 250, img: "/images/ring3.jpg", category: "Yüzük" },
];

export default function Shop() {
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [sortOrder, setSortOrder] = useState("default");

  useEffect(() => {
    const searchTerm = searchParams.get("search");
    let updatedProducts = [...products];

    // 1. Arama Filtresi
    if (searchTerm) {
      updatedProducts = updatedProducts.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 2. Kategori Filtresi
    if (selectedCategory !== "Tümü") {
      updatedProducts = updatedProducts.filter(
        (product) => product.category === selectedCategory
      );
    }

    // 3. Sıralama
    if (sortOrder === "price-asc") {
      updatedProducts.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      updatedProducts.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(updatedProducts);
  }, [selectedCategory, sortOrder, searchParams]);

  const categories = ["Tümü", "Yüzük", "Kolye", "Küpe", "Bileklik", "Saat"];

  return (
    <div className="container-fluid py-5 my-5">
      <div className="row g-4">
        {/* Filtre ve Sıralama Alanı */}
        <div className="col-lg-3">
          <div className="bg-light p-4 rounded shadow-sm sticky-top" style={{ top: "80px" }}>
            <h4 className="fw-bold mb-4 text-dark">Kategoriler</h4>
            <div className="list-group">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`list-group-item list-group-item-action fw-semibold ${
                    selectedCategory === category ? "active bg-dark border-dark" : ""
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <h4 className="fw-bold mb-3 mt-5 text-dark">Sırala</h4>
            <select
              className="form-select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="default">Varsayılan</option>
              <option value="price-asc">Fiyata Göre Artan</option>
              <option value="price-desc">Fiyata Göre Azalan</option>
            </select>
          </div>
        </div>

        {/* Ürün Listesi Alanı */}
        <div className="col-lg-9">
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div className="col" key={product.id}>
                  <div className="card h-100 product-card shadow-sm border-0">
                    <Link to={`/shop/${product.id}`} className="text-decoration-none text-dark">
                      <img src={product.img} className="card-img-top" alt={product.name} style={{ height: "300px", objectFit: "cover" }} />
                    </Link>
                    <div className="card-body d-flex flex-column text-center">
                      <h5 className="card-title fw-semibold">{product.name}</h5>
                      <p className="card-text text-dark fw-bold fs-5">${product.price}</p>
                      <div className="mt-auto">
                        <button onClick={() => addToCart(product)} className="btn btn-outline-dark me-2">
                          <FontAwesomeIcon icon={faShoppingCart} />
                        </button>
                        <button onClick={() => addToWishlist(product)} className="btn btn-outline-dark">
                          <FontAwesomeIcon icon={faHeart} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center my-5">
                <h4 className="text-muted">Aradığınız kriterlere uygun ürün bulunamadı.</h4>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>
        {`
        .product-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 16px rgba(0,0,0,0.15) !important;
        }
        .list-group-item.active {
          background-color: #343a40 !important;
          border-color: #343a40 !important;
        }
        `}
      </style>
    </div>
  );
}
