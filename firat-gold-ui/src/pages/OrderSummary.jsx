// src/pages/OrderSummary.jsx
import React from "react";
import { useLocation, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";

export default function OrderSummary() {
  const location = useLocation();
  const { order } = location.state || {};

  // orderItems verisinin varlığını kontrol et ve yoksa boş bir dizi ata
  const orderItems = order?.orderItems || [];
  
  if (!order) {
    return (
      <div className="container py-5 my-5 text-center" style={{ minHeight: "70vh" }}>
        <h2 className="text-danger">Geçersiz Sipariş!</h2>
        <p className="text-muted">Lütfen siparişinizi tamamlamak için ödeme sayfasına gidin.</p>
        <Link to="/checkout" className="btn btn-dark mt-3">
          Ödeme Sayfasına Dön
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5 my-5">
      <div className="text-center mb-5">
        <FontAwesomeIcon icon={faCheckCircle} className="text-success mb-3" style={{ fontSize: "6rem" }} />
        <h2 className="fw-bold">Siparişiniz İçin Teşekkürler!</h2>
        <p className="text-muted">Siparişiniz başarıyla alındı ve hazırlanmaya başladı.</p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm p-4">
            <h4 className="fw-bold mb-4 border-bottom pb-2">Sipariş Özeti</h4>
            
            <div className="mb-4">
              <h5 className="fw-bold">Müşteri Bilgileri</h5>
              <p className="mb-1"><strong>Ad Soyad:</strong> {order.shippingAddress?.fullName || 'Belirtilmemiş'}</p>
              <p className="mb-1"><strong>Adres:</strong> {order.shippingAddress?.address || 'Belirtilmemiş'}</p>
              <p className="mb-1"><strong>Şehir:</strong> {order.shippingAddress?.city || 'Belirtilmemiş'}</p>
            </div>

            <div className="mb-4">
              <h5 className="fw-bold">Sipariş Kalemleri</h5>
              <ul className="list-group list-group-flush">
                {/* Güvenli erişim için orderItems değişkenini kullanıyoruz */}
                {orderItems.map(item => (
                  <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                    <div>
                      <h6 className="my-0">Ürün ID: {item.product_id}</h6>
                      <small className="text-muted">Adet: {item.quantity}</small>
                    </div>
                    <span className="fw-bold">{item.price_at_order * item.quantity} TL</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="d-flex justify-content-between align-items-center border-top pt-3">
              <h5 className="fw-bold">Toplam Tutar</h5>
              <h5 className="fw-bold text-dark">{order.total_amount} TL</h5>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-5">
        <Link to="/shop" className="btn btn-dark btn-lg">
          Alışverişe Devam Et
        </Link>
      </div>
    </div>
  );
}