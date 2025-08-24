import React, { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
// toast artık buradan kaldırıldı
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faShoppingCart, faPlus, faMinus } from "@fortawesome/free-solid-svg-icons";

import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

// Ürünler, bu verileri bir API'den alacağınız zaman değiştirebilirsiniz.
const allProducts = [
  { id: 1, name: "Minimalist Yüzük", price: 120, description: "Şık ve modern tasarımıyla minimalist yüzük.", img: "/images/ring.jpg", category: "Yüzük" },
  { id: 2, name: "Pırlanta Kolye", price: 350, description: "Işıltılı pırlantalarla süslenmiş zarif kolye.", img: "/images/necklace.jpg", category: "Kolye" },
  { id: 3, name: "Zarif Küpe", price: 90, description: "Her kıyafete uyum sağlayan, zarif tasarımlı küpe.", img: "/images/earrings.jpg", category: "Küpe" },
  { id: 4, name: "Altın Bileklik", price: 150, description: "Klasik ve zamansız bir parça olan altın bileklik.", img: "/images/bracelet.jpg", category: "Bileklik" },
  { id: 5, name: "Lüks Saat", price: 500, description: "Göz alıcı tasarımıyla lüks saat.", img: "/images/pendant.jpg", category: "Saat" },
  { id: 6, name: "Tektaş Pırlanta", price: 650, description: "Geleneksel ve şık tektaş pırlanta.", img: "/images/ring2.jpg", category: "Yüzük" },
  { id: 7, name: "Gümüş Kolye", price: 200, description: "Günlük kullanım için ideal gümüş kolye.", img: "/images/necklace2.jpg", category: "Kolye" },
  { id: 8, name: "Daire Küpe", price: 80, description: "Modern ve minimalist daire küpe.", img: "/images/earrings2.jpg", category: "Küpe" },
  { id: 9, name: "İnce Bileklik", price: 110, description: "Zarif ve ince tasarımlı bileklik.", img: "/images/bracelet2.jpg", category: "Bileklik" },
  { id: 10, name: "Klasik Saat", price: 420, description: "Zamansız tasarıma sahip klasik saat.", img: "/images/watch.jpg", category: "Saat" },
  { id: 11, name: "İsimli Kolye", price: 280, description: "Kişiye özel isimli kolye.", img: "/images/necklace3.jpg", category: "Kolye" },
  { id: 12, name: "Taşlı Yüzük", price: 250, description: "Özel günlerin vazgeçilmezi taşlı yüzük.", img: "/images/ring3.jpg", category: "Yüzük" },
];

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // URL'den gelen id'ye göre ürünü bul
    const foundProduct = allProducts.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
      setQuantity(1); // Sayfa değiştiğinde miktarı sıfırla
    } else {
      setProduct(null);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="container text-center my-5 py-5">
        <h2 className="text-danger">Ürün bulunamadı!</h2>
        <Link to="/shop" className="btn btn-dark mt-3">Mağazaya Geri Dön</Link>
      </div>
    );
  }

  // Toast bildirimleri artık context dosyasında yönetilecek.
  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  // Toast bildirimleri artık context dosyasında yönetilecek.
  const handleAddToWishlist = () => {
    addToWishlist(product);
  };

  // İlgili ürünleri bulma: aynı kategorideki diğer ürünler
  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4); // Sadece ilk 4 ürünü al

  return (
    <div className="container my-5 py-5">
      <div className="row g-5">
        {/* Ürün Görseli */}
        <div className="col-lg-6">
          <img
            src={product.img}
            alt={product.name}
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: "600px", objectFit: "cover", width: "100%" }}
          />
        </div>

        {/* Ürün Bilgileri ve Butonlar */}
        <div className="col-lg-6 d-flex flex-column justify-content-center">
          <h1 className="fw-bold text-dark">{product.name}</h1>
          <h2 className="text-dark fw-light mt-3">${product.price}</h2>
          <p className="text-muted mt-3">{product.description}</p>
          
          <div className="d-flex align-items-center mt-4">
            <span className="fw-semibold me-3">Adet:</span>
            <div className="btn-group">
              <button
                className="btn btn-outline-dark"
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
              >
                <FontAwesomeIcon icon={faMinus} />
              </button>
              <span className="btn btn-light border-dark">{quantity}</span>
              <button
                className="btn btn-outline-dark"
                onClick={() => setQuantity(prev => prev + 1)}
              >
                <FontAwesomeIcon icon={faPlus} />
              </button>
            </div>
          </div>

          <div className="mt-4">
            <button
              onClick={handleAddToCart}
              className="btn btn-dark btn-lg me-3"
            >
              <FontAwesomeIcon icon={faShoppingCart} className="me-2" />
              Sepete Ekle
            </button>
            <button
              onClick={handleAddToWishlist}
              className="btn btn-outline-dark btn-lg"
            >
              <FontAwesomeIcon icon={faHeart} />
            </button>
          </div>
        </div>
      </div>

      {/* İlgili Ürünler Bölümü */}
      <div className="mt-5 pt-5">
        <h3 className="fw-bold mb-4 text-center">İlgili Ürünler</h3>
        <div className="row g-4">
          {relatedProducts.map((p) => (
            <div className="col-sm-6 col-md-4 col-lg-3" key={p.id}>
              <div className="card product-card shadow-sm border-0 position-relative h-100">
                <Link to={`/shop/${p.id}`} className="text-decoration-none text-dark">
                  <div className="image-container">
                    <img src={p.img} className="card-img-top product-img" alt={p.name} />
                  </div>
                  <div className="card-body text-center">
                    <h5 className="card-title fw-semibold">{p.name}</h5>
                    <p className="text-dark fw-bold fs-5">${p.price}</p>
                  </div>
                </Link>
              </div>
            </div>
          ))}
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
        .product-img {
            height: 250px;
            object-fit: cover;
        }
        `}
      </style>
    </div>
  );
}
