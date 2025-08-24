import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_BASE_URL = 'http://localhost:3000/api/admin';

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategory, setEditingCategory] = useState(null);
  const [editCategoryName, setEditCategoryName] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/categories`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCategories(response.data);
    } catch (error) {
      console.error("Kategoriler getirilirken hata oluştu:", error);
      toast.error("Kategoriler yüklenemedi.");
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) {
      toast.warn("Kategori adı boş olamaz.");
      return;
    }

    try {
      await axios.post(`${API_BASE_URL}/categories`, { name: newCategoryName }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Kategori başarıyla eklendi.");
      setNewCategoryName('');
      fetchCategories();
    } catch (error) {
      console.error("Kategori eklenirken hata oluştu:", error);
      toast.error("Kategori eklenemedi.");
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (window.confirm("Bu kategoriyi silmek istediğinizden emin misiniz?")) {
      try {
        await axios.delete(`${API_BASE_URL}/categories/${categoryId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Kategori başarıyla silindi.");
        fetchCategories();
      } catch (error) {
        console.error("Kategori silinirken hata oluştu:", error);
        const errorMessage = error.response?.data?.message || "Kategori silinemedi.";
        toast.error(errorMessage);
      }
    }
  };

  const handleEditClick = (category) => {
    setEditingCategory(category);
    setEditCategoryName(category.name);
  };

  const handleUpdateCategory = async (e) => {
    e.preventDefault();
    if (!editCategoryName.trim()) {
      toast.warn("Kategori adı boş olamaz.");
      return;
    }

    try {
      await axios.put(`${API_BASE_URL}/categories/${editingCategory.id}`, { name: editCategoryName }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Kategori başarıyla güncellendi.");
      setEditingCategory(null);
      setEditCategoryName('');
      fetchCategories();
    } catch (error) {
      console.error("Kategori güncellenirken hata oluştu:", error);
      toast.error("Kategori güncellenemedi.");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Kategori Yönetimi</h2>

      <div className="card mb-4">
        <div className="card-header">Yeni Kategori Ekle</div>
        <div className="card-body">
          <form onSubmit={handleAddCategory}>
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Yeni kategori adı"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
              />
              <button className="btn btn-primary" type="submit">Ekle</button>
            </div>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-header">Mevcut Kategoriler</div>
        <ul className="list-group list-group-flush">
          {categories.length > 0 ? (
            categories.map((category) => (
              <li key={category.id} className="list-group-item d-flex justify-content-between align-items-center">
                {editingCategory && editingCategory.id === category.id ? (
                  <form onSubmit={handleUpdateCategory} className="d-flex w-100">
                    <input
                      type="text"
                      className="form-control me-2"
                      value={editCategoryName}
                      onChange={(e) => setEditCategoryName(e.target.value)}
                    />
                    <button type="submit" className="btn btn-success btn-sm me-2">Kaydet</button>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEditingCategory(null)}>İptal</button>
                  </form>
                ) : (
                  <>
                    <span>{category.name}</span>
                    <div>
                      <button
                        className="btn btn-info btn-sm me-2"
                        onClick={() => handleEditClick(category)}
                      >
                        Düzenle
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteCategory(category.id)}
                      >
                        Sil
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))
          ) : (
            <li className="list-group-item">Henüz kategori bulunmuyor.</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default CategoryManagement;