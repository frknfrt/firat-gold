// src/pages/Cart.jsx
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom"; // useNavigate hook'u eklendi
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashAlt, faPlus, faMinus } from "@fortawesome/free-solid-svg-icons";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);
  const navigate = useNavigate(); // useNavigate tanımlandı

  const calculateTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <div className="container py-5 my-5">
      <h2 className="fw-bold mb-4 text-center text-dark">Sepetim</h2>

      {cartItems.length === 0 ? (
        <div className="text-center d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "60vh" }}>
          <h4 className="mb-3 text-muted">Sepetinizde ürün bulunmuyor.</h4>
          <p className="text-muted mb-4">Harika ürünleri keşfetmek için alışverişe başlayın.</p>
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
                  <th scope="col" className="py-3">Adet</th>
                  <th scope="col" className="py-3">Toplam</th>
                  <th scope="col" className="py-3">Eylemler</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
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
                      <div className="d-flex align-items-center justify-content-center">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <FontAwesomeIcon icon={faMinus} />
                        </button>
                        <span className="mx-3 fs-5">{item.quantity}</span>
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <FontAwesomeIcon icon={faPlus} />
                        </button>
                      </div>
                    </td>
                    <td className="text-dark fw-bold fs-5">${item.price * item.quantity}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <FontAwesomeIcon icon={faTrashAlt} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mt-4">
            <h4 className="fw-bold my-3 my-md-0">
              Toplam Tutar: <span className="text-dark fw-bold">${calculateTotalPrice()}</span>
            </h4>
            <button
              className="btn btn-dark px-5 fw-bold"
              onClick={() => navigate("/checkout")} // useNavigate ile yönlendirme yapılıyor
            >
              Ödemeye Geç
            </button>
          </div>
        </>
      )}
    </div>
  );
}