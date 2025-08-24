// src/App.jsx
import React, { useLayoutEffect, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Context providerları
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

// Bileşenler
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Sayfalar
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Contact from './pages/Contact';
import About from './pages/About';
import WishlistPage from './pages/WishlistPage';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSummary from './pages/OrderSummary';
import FAQ from './pages/FAQ';
import PaymentOptions from './pages/PaymentOptions';
import HelpCenter from './pages/HelpCenter';
import Shipping from './pages/Shipping';
import Returns from './pages/Returns';
import Privacy from './pages/Privacy';
import Orders from './pages/Orders';
import AdminDashboard from './pages/AdminDashboard';
import ProductManagement from "./pages/ProductManagement";
import UserManagement from "./pages/UserManagement";
import ProductForm from "./pages/ProductForm";
import CategoryManagement from "./pages/CategoryManagement";
import OrderDetail from './pages/OrderDetail';

// Bu bileşen, her rota değiştiğinde sayfanın en üstüne kaydırır.
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.name) {
      setIsLoggedIn(true);
      setUserName(user.name);
    } else {
      setIsLoggedIn(false);
      setUserName('');
    }
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar isLoggedIn={isLoggedIn} userName={userName} setIsLoggedIn={setIsLoggedIn} />
      <main className="flex-grow-1">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:id" element={<ProductDetail />} />
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/ordersummary" element={<OrderSummary />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/payment-options" element={<PaymentOptions />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/privacy" element={<Privacy />} />
          
          {/* KULLANICI SİPARİŞ ROTLARI */}
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:id" element={<OrderDetail />} />
          
          {/* YÖNETİCİ ROTLARI */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/products" element={<ProductManagement />} />
          <Route path="/admin/products/add" element={<ProductForm />} />
          <Route path="/admin/products/edit/:id" element={<ProductForm />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/categories" element={<CategoryManagement />} />
          
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
}

const AppWrapper = () => (
  <Router>
    <WishlistProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </WishlistProvider>
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="colored"
    />
    <Footer />
  </Router>
);

export default AppWrapper;