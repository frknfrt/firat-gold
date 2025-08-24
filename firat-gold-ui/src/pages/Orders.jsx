import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

// Müşteri API'sine yönlendirme yapıyoruz
const API_BASE_URL = 'http://localhost:3000/api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // localStorage'dan token alıyoruz
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchOrders = async () => {
      // Eğer token yoksa, veri çekmeye gerek yok
      if (!token) {
        setLoading(false);
        setError("Siparişlerinizi görmek için lütfen giriş yapın.");
        return;
      }
      
      try {
        // Backend'deki kullanıcıya özel sipariş rotamızı kullanıyoruz
        const response = await axios.get(`${API_BASE_URL}/orders`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(response.data);
      } catch (err) {
        console.error("Siparişler getirilirken hata oluştu:", err);
        setError("Siparişler yüklenirken bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Beklemede': return 'bg-warning text-dark';
      case 'Hazırlanıyor': return 'bg-info text-dark';
      case 'Kargoya Verildi': return 'bg-primary text-white';
      case 'Teslim Edildi': return 'bg-success text-white';
      case 'İptal Edildi': return 'bg-danger text-white';
      default: return 'bg-secondary text-white';
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <h4 className="ms-3 text-secondary">Siparişleriniz yükleniyor...</h4>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5 text-center">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <h1 className="fw-bold mb-4">Siparişlerim</h1>
          
          {orders.length === 0 ? (
            <div className="alert alert-info text-center" role="alert">
              <h4 className="alert-heading">Henüz bir siparişiniz bulunmamaktadır.</h4>
              <p>Favori ürünlerinizi keşfetmek için mağazamızı ziyaret edin.</p>
              <hr />
              <Link to="/shop" className="btn btn-primary">
                Alışverişe Başla
              </Link>
            </div>
          ) : (
            <div className="d-grid gap-4">
              {orders.map((order) => (
                <div key={order.id} className="card shadow-sm border-0">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div>
                        <h5 className="card-title mb-1 fw-bold">Sipariş ID: #{order.id}</h5>
                        <p className="card-text text-muted mb-0">Tarih: {new Date(order.order_date).toLocaleDateString()}</p>
                      </div>
                      <span className={`badge rounded-pill fw-normal ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>

                    <div className="d-flex justify-content-end pt-3 border-top">
                      <Link to={`/orders/${order.id}`} className="btn btn-primary">
                        Detayları Görüntüle
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}