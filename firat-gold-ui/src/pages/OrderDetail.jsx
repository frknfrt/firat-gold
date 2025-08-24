import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'bootstrap/dist/css/bootstrap.min.css';

const API_BASE_URL = 'http://localhost:3000/api';

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/orders/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrder(response.data);
      } catch (err) {
        console.error("Sipariş detayları getirilirken hata oluştu:", err);
        setError("Sipariş detayları yüklenirken bir hata oluştu.");
        toast.error("Sipariş detayları yüklenemedi.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, token]);

  if (loading) {
    return <div className="container mt-5 text-center">Yükleniyor...</div>;
  }

  if (error) {
    return <div className="container mt-5 text-center alert alert-danger">{error}</div>;
  }

  if (!order) {
    return <div className="container mt-5 text-center alert alert-warning">Sipariş bulunamadı.</div>;
  }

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

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Sipariş Detayları <span className={`badge ${getStatusColor(order.status)}`}>{order.status}</span></h2>
        <button className="btn btn-secondary" onClick={() => navigate('/orders')}>
          <i className="bi bi-arrow-left"></i> Geri Dön
        </button>
      </div>

      <div className="row g-4">
        {/* Sol Sütun: Sipariş ve Kullanıcı Bilgileri */}
        <div className="col-lg-6">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-dark text-white">Sipariş ve Kullanıcı Bilgileri</div>
            <div className="card-body">
              <ul className="list-group list-group-flush">
                <li className="list-group-item"><strong>Sipariş ID:</strong> {order.id}</li>
                <li className="list-group-item"><strong>Toplam Tutar:</strong> {parseFloat(order.total_amount).toFixed(2)} TL</li>
                <li className="list-group-item"><strong>Sipariş Tarihi:</strong> {new Date(order.order_date).toLocaleString()}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Sağ Sütun: Sipariş Durumu */}
        <div className="col-lg-6">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-dark text-white">Sipariş Durumu</div>
            <div className="card-body">
              <div className="mb-3">
                <p className="card-text">Siparişin mevcut durumu: <span className={`badge ${getStatusColor(order.status)}`}>{order.status}</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sipariş Edilen Ürünler */}
      <div className="card shadow-sm mt-4">
        <div className="card-header bg-dark text-white">Sipariş Edilen Ürünler</div>
        <div className="card-body">
          <ul className="list-group">
            {order.items?.length > 0 ? (
              order.items.map((item) => (
                <li key={item.id} className="list-group-item d-flex align-items-center">
                  <img src={`http://localhost:3000${item.product_image}`} alt={item.product_name} className="img-thumbnail me-3" style={{ width: '60px', height: '60px' }} />
                  <div className="flex-grow-1">
                    <p className="mb-0"><strong>{item.product_name}</strong></p>
                    <small>Adet: {item.quantity} x {parseFloat(item.price_at_order).toFixed(2)} TL</small>
                  </div>
                  <span className="fw-bold">{parseFloat(item.quantity * item.price_at_order).toFixed(2)} TL</span>
                </li>
              ))
            ) : (
              <li className="list-group-item text-center text-muted">Sipariş ürünü bulunamadı.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;