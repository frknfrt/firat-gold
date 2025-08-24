// src/pages/UserManagement.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          toast.error("Yönetici yetkisi gerekli.");
          navigate('/login');
          return;
        }

        const response = await axios.get('http://localhost:3000/api/admin/users', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUsers(response.data);
        setLoading(false);
      } catch (err) {
        setError("Kullanıcılar getirilirken bir hata oluştu.");
        setLoading(false);
        console.error("API hatası:", err);

        if (err.response?.status === 403) {
          toast.error("Bu sayfaya erişim yetkiniz yok.");
          navigate('/login');
        } else {
          toast.error("Kullanıcılar yüklenemedi.");
        }
      }
    };

    fetchUsers();
  }, [navigate]);

  if (loading) {
    return (
      <div className="container mt-5 pt-5">
        <div className="text-center">Kullanıcılar yükleniyor...</div>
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
        <h1>Yönetici Paneli - Kullanıcı Yönetimi</h1>
        <Link to="/admin" className="btn btn-secondary">
          Dashboard'a Geri Dön
        </Link>
      </div>

      {users.length === 0 ? (
        <div className="alert alert-info">Henüz kullanıcı bulunmuyor.</div>
      ) : (
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Adı</th>
              <th>E-posta</th>
              <th>Yönetici</th>
              <th>Kayıt Tarihi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.is_admin ? 'Evet' : 'Hayır'}</td>
                <td>{new Date(user.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}