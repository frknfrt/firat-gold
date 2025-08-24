// src/pages/admindashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const API_BASE_URL = 'http://localhost:3000/api';

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [statusUpdating, setStatusUpdating] = useState(false);
  const navigate = useNavigate();

  //const token = localStorage.getItem('token');
  const token = "dev-token";

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        if (!token) {
          toast.error("Yönetici yetkisi gerekli.");
          navigate('/login');
          return;
        }

        const headers = { Authorization: `Bearer ${token}` };

        const [ordersResponse, statsResponse] = await Promise.all([
          axios.get(`${API_BASE_URL}/admin/orders`, { headers }),
          axios.get(`${API_BASE_URL}/admin/dashboard-stats`, { headers }),
        ]);

        setOrders(ordersResponse.data);
        setStats(statsResponse.data);
        setLoading(false);

        // Varsayılan olarak ilk siparişi seç
        if (ordersResponse.data.length > 0) {
          fetchOrderDetails(ordersResponse.data[0].id);
        }

      } catch (err) {
        setError("Veriler getirilirken bir hata oluştu.");
        setLoading(false);
        console.error("API hatası:", err);
        if (err.response?.status === 403) {
          toast.error("Bu sayfaya erişim yetkiniz yok.");
          navigate('/login');
        } else {
          toast.error("Veriler yüklenemedi.");
        }
      }
    };
    fetchAdminData();
  }, [navigate, token]);

  const fetchOrderDetails = async (orderId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/admin/orders/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSelectedOrder(response.data);
      setNewStatus(response.data.status);
    } catch (err) {
      console.error("Sipariş detayları getirilirken hata oluştu:", err);
      toast.error("Sipariş detayları yüklenirken bir hata oluştu.");
    }
  };

  const handleStatusUpdate = async () => {
    if (!selectedOrder) return;

    if (newStatus === selectedOrder.status) {
      toast.info("Sipariş durumu zaten bu durumda.");
      return;
    }

    setStatusUpdating(true);
    try {
      await axios.put(`${API_BASE_URL}/admin/orders/${selectedOrder.id}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Sipariş listesini de güncelle
      setOrders(prevOrders => prevOrders.map(order =>
        order.id === selectedOrder.id ? { ...order, status: newStatus } : order
      ));

      // Seçili siparişi de güncelle
      setSelectedOrder(prevOrder => ({ ...prevOrder, status: newStatus }));

      toast.success(`Sipariş durumu başarıyla güncellendi: ${newStatus}`);
    } catch (err) {
      console.error("Sipariş durumu güncellenirken hata oluştu:", err);
      toast.error("Sipariş durumu güncellenirken bir hata oluştu.");
    } finally {
      setStatusUpdating(false);
    }
  };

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
      <div className="container mt-5 pt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Yükleniyor...</span>
        </div>
        <h4 className="mt-3">Veriler yükleniyor...</h4>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5 pt-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container my-5 pt-5">
      <h1 className="mb-4">Yönetici Paneli - Genel Bakış</h1>

      {/* İstatistik Kartları */}
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card text-white bg-primary mb-3">
            <div className="card-body">
              <h5 className="card-title">Toplam Kullanıcı</h5>
              <p className="card-text fs-3">{stats.totalUsers}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-white bg-success mb-3">
            <div className="card-body">
              <h5 className="card-title">Toplam Sipariş</h5>
              <p className="card-text fs-3">{stats.totalOrders}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-white bg-info mb-3">
            <div className="card-body">
              <h5 className="card-title">Toplam Kazanç</h5>
              <p className="card-text fs-3">{parseFloat(stats.totalSales).toFixed(2)} TL</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4 d-flex justify-content-between align-items-center">
        <h2>Sipariş Yönetimi</h2>
        <div className="d-flex gap-2">
          <Link to="/admin/products" className="btn btn-primary">Ürün Yönetimi</Link>
          <Link to="/admin/users" className="btn btn-info">Kullanıcı Yönetimi</Link>
          <Link to="/admin/categories" className="btn btn-success">Kategori Yönetimi</Link>
        </div>
      </div>

      <div className="row">
        {/* Sipariş Listesi (Sol Kısım) */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-header bg-dark text-white">
              Sipariş Listesi ({orders.length})
            </div>
            <div className="list-group list-group-flush" style={{ maxHeight: '600px', overflowY: 'auto' }}>
              {orders.length === 0 ? (
                <div className="p-3 text-center text-muted">Henüz sipariş bulunmuyor.</div>
              ) : (
                orders.map((order) => (
                  <button
                    key={order.id}
                    className={`list-group-item list-group-item-action ${selectedOrder?.id === order.id ? 'active' : ''}`}
                    onClick={() => fetchOrderDetails(order.id)}
                  >
                    <div className="d-flex w-100 justify-content-between">
                      <h6 className="mb-1 fw-bold">Sipariş #{order.id}</h6>
                      <small className={`badge ${getStatusColor(order.status)}`}>{order.status}</small>
                    </div>
                    <p className="mb-1 text-muted">Tarih: {new Date(order.order_date).toLocaleDateString()}</p>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sipariş Detayları (Sağ Kısım) */}
        <div className="col-md-6 mb-4">
          {selectedOrder ? (
            <div className="card shadow-sm">
              <div className="card-header bg-dark text-white">
                Sipariş Detayı #{selectedOrder.id}
              </div>
              <div className="card-body">
                {/* Sipariş Durumu ve Güncelleme Alanı */}
                <div className="mb-4">
                  <h5 className="card-title fw-bold">Durum</h5>
                  <div className="d-flex align-items-center">
                    <select
                      className="form-select me-2"
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value)}
                      disabled={statusUpdating}
                    >
                      {['Beklemede', 'Hazırlanıyor', 'Kargoya Verildi', 'Teslim Edildi', 'İptal Edildi'].map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                    <button
                      className="btn btn-success"
                      onClick={handleStatusUpdate}
                      disabled={statusUpdating}
                    >
                      {statusUpdating ? 'Güncelleniyor...' : 'Güncelle'}
                    </button>
                  </div>
                </div>

                {/* Müşteri ve Sipariş Bilgileri */}
                <div className="mb-4">
                  <h5 className="card-title fw-bold">Müşteri Bilgileri</h5>
                  <p><strong>Adı:</strong> {selectedOrder.user?.name || 'Bilinmiyor'}</p>
                  <p><strong>Email:</strong> {selectedOrder.user?.email || 'Bilinmiyor'}</p>
                  <h5 className="card-title fw-bold mt-4">Sipariş Bilgileri</h5>
                  <p><strong>Toplam Tutar:</strong> {parseFloat(selectedOrder.total_amount).toFixed(2)} TL</p>
                  <p><strong>Tarih:</strong> {new Date(selectedOrder.order_date).toLocaleDateString()}</p>
                </div>

                {/* Sipariş Edilen Ürünler */}
                <div>
                  <h5 className="card-title fw-bold">Sipariş İçeriği</h5>
                  <ul className="list-group">
                    {selectedOrder.items?.map(item => (
                      <li key={item.id} className="list-group-item d-flex align-items-center">
                        <img src={`http://localhost:3000${item.product_image}`} alt={item.product_name} className="img-thumbnail me-3" style={{ width: '60px', height: '60px' }} />
                        <div>
                          <strong>{item.product_name}</strong>
                          <span className="text-muted ms-2">x{item.quantity}</span>
                          <div className="text-primary fw-bold">Fiyat: {parseFloat(item.price_at_order).toFixed(2)} TL</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="alert alert-info text-center mt-3">
              Detaylarını görmek için soldan bir sipariş seçin.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}