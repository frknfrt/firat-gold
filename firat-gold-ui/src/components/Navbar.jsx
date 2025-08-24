// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { AuthContext } from "../context/AuthContext"; // AuthContext'i ekledik
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faHeart, faShoppingCart, faUser, faSignOutAlt, faBoxOpen } from "@fortawesome/free-solid-svg-icons"; // Yeni ikon eklendi
import { toast } from "react-toastify";

export default function Navbar() {
  const { cartItems = [] } = useContext(CartContext);
  const { wishlistItems = [] } = useContext(WishlistContext);
  const { user, logout } = useContext(AuthContext); // AuthContext'ten user ve logout'u alıyoruz
  const [scrolled, setScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim() !== "") {
      navigate(`/shop?search=${searchTerm}`);
      setIsMenuOpen(false);
    }
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    logout(); // AuthContext'teki logout fonksiyonunu kullan
    toast.info("Başarıyla çıkış yapıldı.");
    navigate("/login");
  };

  const navLinks = [
    { name: "Anasayfa", path: "/" },
    { name: "Mağaza", path: "/shop" },
    { name: "Hakkımızda", path: "/about" },
    { name: "İletişim", path: "/contact" },
    { name: "SSS", path: "/faq" },
  ];

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top ${scrolled ? "navbar-shrink" : ""} navbar-light bg-white`}
    >
      <div className="container-fluid">
        {/* Logo */}
        <Link
          className={`navbar-brand fw-bold fs-3 ${scrolled ? "fs-4" : "fs-3"} text-dark`}
          to="/"
          onClick={handleLinkClick}
        >
          FRTAltın
        </Link>

        {/* Hamburger */}
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={isMenuOpen ? "true" : "false"}
          aria-label="Toggle navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`} id="navbarNav">
          {/* Menü */}
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-4">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.name}>
                <Link
                  className="nav-link text-dark fw-semibold nav-hover"
                  to={link.path}
                  onClick={handleLinkClick}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            {/* SOL MENÜ: Sadece giriş yapmış kullanıcılar için "Siparişlerim" linki */}
            {user && (
              <li className="nav-item">
                <Link className="nav-link text-dark fw-semibold nav-hover" to="/orders" onClick={handleLinkClick}>
                  Siparişlerim
                </Link>
              </li>
            )}
            {/* YÖNETİCİ MENÜSÜ */}
            {user?.is_admin && (
              <li className="nav-item">
                <Link className="nav-link text-dark fw-semibold nav-hover" to="/admin" onClick={handleLinkClick}>
                  Yönetici Paneli
                </Link>
              </li>
            )}
          </ul>

          {/* Sağ Menü */}
          <div className="right-section">
            {/* Arama */}
            <form className="d-flex search-box" onSubmit={handleSearch}>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ara..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="btn btn-outline-dark" type="submit">
                  <FontAwesomeIcon icon={faSearch} />
                </button>
              </div>
            </form>

            {/* İkonlar */}
            <div className="icon-group d-flex align-items-center gap-4">
              <Link
                to="/wishlist"
                className="nav-link text-dark position-relative"
                onClick={handleLinkClick}
              >
                <FontAwesomeIcon icon={faHeart} />
                {wishlistItems.length > 0 && (
                  <span className="badge bg-danger position-absolute top-0 start-100 translate-middle rounded-pill">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                className="nav-link text-dark position-relative"
                onClick={handleLinkClick}
              >
                <FontAwesomeIcon icon={faShoppingCart} />
                {cartItems.length > 0 && (
                  <span className="badge bg-danger position-absolute top-0 start-100 translate-middle rounded-pill">
                    {cartItems.length}
                  </span>
                )}
              </Link>

              {/* SAĞ MENÜ: Kullanıcı Durumuna Göre Koşullu Render */}
              {user ? (
                <>
                  <span className="nav-link text-dark fw-semibold d-none d-md-inline-block">
                    Hoş geldin, **{user.name.split(" ")[0]}**
                  </span>
                  <button onClick={handleLogout} className="btn btn-sm btn-outline-dark">
                    <FontAwesomeIcon icon={faSignOutAlt} />
                    <span className="d-none d-md-inline ms-1">Çıkış Yap</span>
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="nav-link text-dark"
                  onClick={handleLinkClick}
                >
                  <FontAwesomeIcon icon={faUser} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CSS */}
      <style>
        {`
        nav.navbar {
          padding: 1.5rem;
          background-color: #fff !important;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          transition: all 0.4s ease;
        }
        .navbar-shrink {
          padding: 0.5rem 1.5rem !important;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        .navbar-brand {
          transition: font-size 0.3s ease;
        }
        .nav-hover {
          position: relative;
        }
        .nav-hover::after {
          content: '';
          display: block;
          width: 0;
          height: 2px;
          background: #000;
          transition: width 0.3s ease;
          position: absolute;
          bottom: -6px;
          left: 0;
        }
        .nav-hover:hover::after {
          width: 100%;
        }
        .navbar-nav .nav-link {
          padding: 0 1rem;
        }
        .right-section {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .search-box {
          max-width: 250px;
        }
        .nav-link.fw-semibold {
            white-space: nowrap;
        }

        /* Responsive */
        @media(max-width: 991px) {
          .navbar-collapse {
            background-color: #fff;
            padding: 1rem;
            border-top: 1px solid #eee;
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }
          .navbar-nav {
            width: 100%;
            margin-bottom: 0.5rem;
          }
          .navbar-nav .nav-item {
            border-bottom: 1px solid #eee;
            margin-bottom: 0.5rem;
          }
          .navbar-nav .nav-link {
            padding-left: 0 !important;
          }
          .right-section {
            flex-direction: column;
            align-items: flex-start;
            width: 100%;
            gap: 1rem;
          }
          .search-box {
            width: 100%;
          }
          .icon-group {
            justify-content: space-around;
            width: 100%;
            font-size: 1.3rem;
            padding-top: 0.5rem;
            border-top: 1px solid #eee;
          }
        }
        `}
      </style>
    </nav>
  );
}