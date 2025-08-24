// src/pages/Checkout.jsx
import React, { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faUserLock } from "@fortawesome/free-solid-svg-icons";

export default function Checkout() {
  const { cartItems, clearCart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    paymentMethod: "creditCard",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const calculateTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      toast.error("Sepetinizde ürün yok!", {
        position: "top-right",
        autoClose: 1500,
        theme: "light",
      });
      return;
    }
    
    const token = localStorage.getItem('token');
    
    if (!token) {
      toast.error("Sipariş vermek için lütfen giriş yapın.");
      navigate("/login");
      return;
    }

    setLoading(true);

    try {
      const checkoutData = {
        cartItems: cartItems.map(item => ({
          id: item.id,
          price: item.price,
          quantity: item.quantity,
        })),
        shippingAddress: {
          fullName: formData.fullName,
          address: formData.address,
          city: formData.city,
        },
      };

      const response = await axios.post(
        "http://localhost:3000/api/checkout",
        checkoutData,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      
      console.log("Sipariş başarıyla oluşturuldu:", response.data);
      toast.success("Siparişiniz başarıyla alındı!");

      clearCart();
      navigate("/ordersummary", {
        state: {
          order: {
            ...response.data.order,
            shippingAddress: checkoutData.shippingAddress,
          },
        },
      });

    } catch (error) {
      const errorMessage = error.response?.data?.message || "Sipariş oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.";
      toast.error(errorMessage);
      
      if (error.response?.status === 401 || error.response?.status === 403) {
        logout();
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  // YAZILARI GÜNCELLENEN KISIM BURASI
  if (!user) {
    return (
      <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
        <div className="container py-5">
          <div className="card shadow-lg border-0 mx-auto" style={{ maxWidth: '450px' }}>
            <div className="card-body p-5 text-center">
              <FontAwesomeIcon icon={faUserLock} size="5x" className="text-dark mb-4" />
              <h3 className="card-title mb-3 fw-bold">Neredeyse Hazırsınız!</h3>
              <p className="card-text text-muted mb-4">
                Siparişinizi tamamlamak için hesabınıza giriş yapmanız yeterli. Sizi tekrar aramızda görmekten mutluluk duyarız!
              </p>
              <Link to="/login" className="btn btn-dark btn-lg w-100">
                <FontAwesomeIcon icon={faLock} className="me-2" /> Giriş Yap
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5 py-5">
      <h2 className="fw-bold mb-4 text-center">Ödeme Sayfası</h2>
      <div className="row g-5">
        <div className="col-md-7">
          <h4 className="mb-3">Teslimat Bilgileri</h4>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-12">
                <label htmlFor="fullName" className="form-label">Ad Soyad</label>
                <input
                  type="text"
                  className="form-control"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-12">
                <label htmlFor="address" className="form-label">Adres</label>
                <input
                  type="text"
                  className="form-control"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-12">
                <label htmlFor="city" className="form-label">Şehir</label>
                <input
                  type="text"
                  className="form-control"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-12">
                <label htmlFor="paymentMethod" className="form-label">Ödeme Yöntemi</label>
                <select
                  className="form-select"
                  id="paymentMethod"
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleInputChange}
                  required
                >
                  <option value="creditCard">Kredi Kartı</option>
                  <option value="paypal">Havale</option>
                </select>
              </div>
            </div>
            <hr className="my-4" />
            <button className="w-100 btn btn-dark btn-lg" type="submit" disabled={loading}>
              {loading ? "Sipariş Oluşturuluyor..." : "Ödemeyi Tamamla"}
            </button>
          </form>
        </div>
        <div className="col-md-5">
          <div className="card shadow-sm p-4">
            <h4 className="d-flex justify-content-between align-items-center mb-3">
              <span>Sepetiniz</span>
              <span className="badge bg-dark rounded-pill">{cartItems.length}</span>
            </h4>
            <ul className="list-group mb-3">
              {cartItems.map((item) => (
                <li key={item.id} className="list-group-item d-flex justify-content-between lh-sm">
                  <div>
                    <h6 className="my-0">{item.name}</h6>
                    <small className="text-muted">Adet: {item.quantity}</small>
                  </div>
                  <span className="text-muted">{item.price * item.quantity} TL</span>
                </li>
              ))}
              <li className="list-group-item d-flex justify-content-between">
                <span>Toplam (TL)</span>
                <strong>{calculateTotalPrice().toFixed(2)} TL</strong>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}