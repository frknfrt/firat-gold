// src/pages/ProductManagement.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';

export default function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error("Yönetici yetkisi gerekli.");
        navigate('/login');
        return;
      }

      const response = await axios.get('http://localhost:3000/api/admin/products', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProducts(response.data);
      setLoading(false);
    } catch (err) {
      setError("Ürünler getirilirken bir hata oluştu.");
      setLoading(false);
      console.error("API hatası:", err);

      if (err.response?.status === 403) {
        toast.error("Bu sayfaya erişim yetkiniz yok.");
        navigate('/login');
      } else {
        toast.error("Ürünler yüklenemedi.");
      }
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (productId) => {
    if (window.confirm("Bu ürünü silmek istediğinizden emin misiniz?")) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:3000/api/admin/products/${productId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        toast.success("Ürün başarıyla silindi!");
        fetchProducts(); // Listeyi yeniden çek
      } catch (err) {
        console.error("Ürün silme hatası:", err);
        toast.error("Ürün silinirken bir hata oluştu.");
      }
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 pt-5">
        <div className="text-center">Ürünler yükleniyor...</div>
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
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Yönetici Paneli - Ürün Yönetimi</h1>
        <div>
          <Link to="/admin" className="btn btn-secondary me-2">
            Dashboard'a Geri Dön
          </Link>
          <Link to="/admin/products/add" className="btn btn-primary">
            Yeni Ürün Ekle
          </Link>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="alert alert-info">Henüz ürün bulunmuyor.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>ID</th>
                <th>Resim</th>
                <th>Adı</th>
                <th>Fiyat</th>
                <th>Stok</th>
                <th>Açıklama</th>
                <th>İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>
                    {product.image_url && (
                      <img
                        src={`http://localhost:3000${product.image_url}`}
                        alt={product.name}
                        style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                      />
                    )}
                  </td>
                  <td>{product.name}</td>
                  <td>{parseFloat(product.price).toFixed(2)} TL</td>
                  <td>{product.stock}</td>
                  <td>{product.description.substring(0, 50)}...</td>
                  <td>
                    <Link to={`/admin/products/edit/${product.id}`} className="btn btn-warning btn-sm me-2">
                      Düzenle
                    </Link>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(product.id)}
                    >
                      Sil
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}