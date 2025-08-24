// src/pages/WishlistPage.jsx
import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashAlt, faShoppingCart } from "@fortawesome/free-solid-svg-icons";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, clearWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (item) => {
    addToCart(item);
    removeFromWishlist(item.id);
  };

  return (
    <div className="container py-5 my-5">
      <h2 className="fw-bold mb-4 text-center text-dark">İstek Listeniz</h2>

      {wishlist.length === 0 ? (
        <div className="text-center d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "60vh" }}>
          <h4 className="mb-3 text-muted">İstek listeniz boş!</h4>
          <p className="text-muted mb-4">Beğendiğiniz ürünleri buraya ekleyerek daha sonra kolayca bulabilirsiniz.</p>
          <Link to="/shop" className="btn btn-dark px-4 fw-bold">
            Alışverişe Başla
          </Link>
        </div>
      ) : (
        <>
          <div className="table-responsive shadow-sm rounded">
            <table className="table align-middle text-center mb-0 bg-white">
              <thead className="bg-dark text-white">
                <tr>
                  <th scope="col" className="py-3">Ürün</th>
                  <th scope="col" className="py-3">Fiyat</th>
                  <th scope="col" className="py-3">Eylemler</th>
                </tr>
              </thead>
              <tbody>
                {wishlist.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-3">
                        <img
                          src={item.img}
                          alt={item.name}
                          style={{
                            width: "80px",
                            height: "80px",
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                        />
                        <span className="fw-semibold text-dark">{item.name}</span>
                      </div>
                    </td>
                    <td className="text-dark fw-bold fs-5">${item.price}</td>
                    <td>
                      <div className="d-flex justify-content-center gap-2">
                        <button
                          className="btn btn-dark btn-sm"
                          onClick={() => handleAddToCart(item)}
                        >
                          <FontAwesomeIcon icon={faShoppingCart} /> Sepete Ekle
                        </button>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => removeFromWishlist(item.id)}
                        >
                          <FontAwesomeIcon icon={faTrashAlt} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mt-4">
            <button
              className="btn btn-outline-dark"
              onClick={clearWishlist}
            >
              <FontAwesomeIcon icon={faTrashAlt} /> Tüm Listeyi Temizle
            </button>
            <Link to="/shop" className="btn btn-dark px-4 py-2 mt-3 mt-md-0">
              Alışverişe Devam Et
            </Link>
          </div>
        </>
      )}
    </div>
  );
}