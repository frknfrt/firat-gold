// src/pages/ProductForm.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id; // id varsa düzenleme modunda

  const [product, setProduct] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category_id: '',
    image: null,
  });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(isEditing);
  const [error, setError] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error("Yönetici yetkisi gerekli.");
      navigate('/login');
      return;
    }

    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/categories');
        setCategories(response.data);
      } catch (err) {
        console.error('Kategoriler getirilirken hata:', err);
      }
    };
    fetchCategories();

    if (isEditing) {
      const fetchProduct = async () => {
        try {
          const response = await axios.get(`http://localhost:3000/api/products/${id}`);
          setProduct(response.data);
          setImagePreview(response.data.image_url);
          setLoading(false);
        } catch (err) {
          setError('Ürün bilgisi getirilirken hata oluştu.');
          setLoading(false);
          toast.error('Ürün yüklenemedi.');
          console.error('API hatası:', err);
        }
      };
      fetchProduct();
    }
  }, [id, isEditing, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prevProduct) => ({
      ...prevProduct,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setProduct((prevProduct) => ({
      ...prevProduct,
      image: file,
    }));
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(product.image_url);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error("Yetkisiz işlem.");
      return;
    }

    const formData = new FormData();
    formData.append('name', product.name);
    formData.append('description', product.description);
    formData.append('price', product.price);
    formData.append('stock', product.stock);
    formData.append('category_id', product.category_id);
    if (product.image) {
      formData.append('image', product.image);
    } else if (isEditing && product.image_url) {
      formData.append('image_url_unchanged', product.image_url);
    }

    try {
      if (isEditing) {
        await axios.put(`http://localhost:3000/api/admin/products/${id}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        });
        toast.success("Ürün başarıyla güncellendi!");
      } else {
        await axios.post('http://localhost:3000/api/admin/products', formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        });
        toast.success("Ürün başarıyla eklendi!");
      }
      navigate('/admin/products');
    } catch (err) {
      console.error('İşlem hatası:', err);
      toast.error(`Ürün ${isEditing ? 'güncellenirken' : 'eklenirken'} bir hata oluştu.`);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 pt-5">
        <div className="text-center">Ürün bilgisi yükleniyor...</div>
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
        <h1>{isEditing ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}</h1>
        <Link to="/admin/products" className="btn btn-secondary">
          Ürün Yönetimine Geri Dön
        </Link>
      </div>
      <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm">
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Ürün Adı</label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={product.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">Açıklama</label>
          <textarea
            className="form-control"
            id="description"
            name="description"
            rows="3"
            value={product.description}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <div className="mb-3 row">
          <div className="col-md-6">
            <label htmlFor="price" className="form-label">Fiyat (TL)</label>
            <input
              type="number"
              className="form-control"
              id="price"
              name="price"
              value={product.price}
              onChange={handleChange}
              step="0.01"
              required
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="stock" className="form-label">Stok</label>
            <input
              type="number"
              className="form-control"
              id="stock"
              name="stock"
              value={product.stock}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="category_id" className="form-label">Kategori</label>
          <select
            className="form-select"
            id="category_id"
            name="category_id"
            value={product.category_id}
            onChange={handleChange}
            required
          >
            <option value="">Kategori Seçin</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="image" className="form-label">Ürün Resmi</label>
          <input
            type="file"
            className="form-control"
            id="image"
            name="image"
            onChange={handleFileChange}
          />
          {imagePreview && (
            <div className="mt-3">
              <img src={imagePreview.startsWith('/uploads/') ? `http://localhost:3000${imagePreview}` : imagePreview} alt="Önizleme" style={{ maxWidth: '200px' }} />
            </div>
          )}
        </div>
        <button type="submit" className="btn btn-success me-2">
          {isEditing ? 'Ürünü Güncelle' : 'Ürünü Ekle'}
        </button>
        <Link to="/admin/products" className="btn btn-danger">
            İptal
        </Link>
      </form>
    </div>
  );
}