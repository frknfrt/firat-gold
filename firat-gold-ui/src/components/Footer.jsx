// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram, faTwitter, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  return (
    <footer className="bg-dark text-secondary py-5">
      <div className="container">
        <div className="row g-5">
          {/* Bölüm 1: Logo ve Açıklama */}
          <div className="col-lg-3 col-md-6">
            <Link to="/" className="text-white text-decoration-none h4 fw-bold d-block mb-3">FRTAltın</Link>
            <p className="small">
              Zarafet ve kalitenin adresi. En özel anlarınız için en değerli tasarımlar.
            </p>
            <div className="d-flex social-icons mt-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-secondary me-3 fs-4"><FontAwesomeIcon icon={faFacebook} /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-secondary me-3 fs-4"><FontAwesomeIcon icon={faInstagram} /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-secondary me-3 fs-4"><FontAwesomeIcon icon={faTwitter} /></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-secondary fs-4"><FontAwesomeIcon icon={faYoutube} /></a>
            </div>
          </div>

          {/* Bölüm 2: Keşfet */}
          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold text-white mb-3">Keşfet</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none footer-link">Anasayfa</Link></li>
              <li className="mb-2"><Link to="/shop" className="text-secondary text-decoration-none footer-link">Mağaza</Link></li>
              <li className="mb-2"><Link to="/about" className="text-secondary text-decoration-none footer-link">Hakkımızda</Link></li>
              <li className="mb-2"><Link to="/contact" className="text-secondary text-decoration-none footer-link">İletişim</Link></li>
            </ul>
          </div>
          
          {/* Bölüm 3: Müşteri Hizmetleri */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold text-white mb-3">Müşteri Hizmetleri</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/faq" className="text-secondary text-decoration-none footer-link">Sıkça Sorulan Sorular</Link></li>
              <li className="mb-2"><Link to="/help" className="text-secondary text-decoration-none footer-link">Yardım Merkezi</Link></li>
              <li className="mb-2"><Link to="/shipping" className="text-secondary text-decoration-none footer-link">Kargo ve Teslimat</Link></li>
              <li className="mb-2"><Link to="/returns" className="text-secondary text-decoration-none footer-link">İade Koşulları</Link></li>
              <li className="mb-2"><Link to="/privacy" className="text-secondary text-decoration-none footer-link">Gizlilik Politikası</Link></li>
              <li className="mb-2"><Link to="/payment-options" className="text-secondary text-decoration-none footer-link">Ödeme Seçenekleri</Link></li>
            </ul>
          </div>
          
          {/* Bölüm 4: İletişim */}
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold text-white mb-3">Bize Ulaşın</h5>
            <ul className="list-unstyled">
              <li className="d-flex align-items-start mb-2">
                <FontAwesomeIcon icon={faPhone} className="me-2 mt-1" />
                <span className="text-secondary">+90 212 123 45 67</span>
              </li>
              <li className="d-flex align-items-start mb-2">
                <FontAwesomeIcon icon={faEnvelope} className="me-2 mt-1" />
                <span className="text-secondary">info@frtaltin.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <hr className="my-5 border-secondary" />

        {/* Alt Kısım: Telif Hakkı ve Ödeme İkonları */}
        <div className="row justify-content-between align-items-center">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <p className="mb-0 small text-muted">
              &copy; {new Date().getFullYear()} FRTDijitalPazarlama. Tüm hakları saklıdır.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <span className="small text-muted me-3">Güvenli Ödeme:</span>
            <div className="d-inline-flex gap-2">
                {/* SVG formatında kredi kartı ikonları */}
                <svg width="32" height="20" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" className="credit-card-icon"><path fill="#F2F2F2" d="M180 0H20C8.954 0 0 8.954 0 20v80c0 11.046 8.954 20 20 20h160c11.046 0 20-8.954 20-20V20c0-11.046-8.954-20-20-20z"/><path fill="#FF5F00" d="M30 35H70c2.76 0 5 2.24 5 5v30c0 2.76-2.24 5-5 5H30c-2.76 0-5-2.24-5-5V40c0-2.76 2.24-5 5-5z"/><path fill="#EB001B" d="M75 55c0-11.046 8.954-20 20-20s20 8.954 20 20-8.954 20-20 20-20-8.954-20-20z"/><path fill="#F79F1A" d="M125 55c0-11.046 8.954-20 20-20s20 8.954 20 20-8.954 20-20 20-20-8.954-20-20z"/></svg>
                <svg width="32" height="20" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" className="credit-card-icon"><path fill="#F2F2F2" d="M180 0H20C8.954 0 0 8.954 0 20v80c0 11.046 8.954 20 20 20h160c11.046 0 20-8.954 20-20V20c0-11.046-8.954-20-20-20z"/><path fill="#0066CC" d="M30 35h50c2.76 0 5 2.24 5 5v30c0 2.76-2.24 5-5 5H30c-2.76 0-5-2.24-5-5V40c0-2.76 2.24-5 5-5z"/><path fill="#FF9900" d="M100 55c0-11.046 8.954-20 20-20s20 8.954 20 20-8.954 20-20 20-20-8.954-20-20z"/><path fill="#848484" d="M155 55c0-11.046 8.954-20 20-20s20 8.954 20 20-8.954 20-20 20-20-8.954-20-20z"/></svg>
                <svg width="32" height="20" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" className="credit-card-icon"><path fill="#F2F2F2" d="M180 0H20C8.954 0 0 8.954 0 20v80c0 11.046 8.954 20 20 20h160c11.046 0 20-8.954 20-20V20c0-11.046-8.954-20-20-20z"/><path fill="#0066CC" d="M30 35h140c2.76 0 5 2.24 5 5v30c0 2.76-2.24 5-5 5H30c-2.76 0-5-2.24-5-5V40c0-2.76 2.24-5 5-5z"/><path fill="#FFCC00" d="M60 55c0-11.046 8.954-20 20-20s20 8.954 20 20-8.954 20-20 20-20-8.954-20-20z"/></svg>
            </div>
          </div>
        </div>
      </div>
      {/* Footer'a özel CSS */}
      <style>
        {`
          .footer-link {
            transition: color 0.3s ease-in-out;
          }
          .footer-link:hover {
            color: #fff !important;
          }
          .social-icons a {
            transition: color 0.3s ease-in-out;
          }
          .social-icons a:hover {
            color: #fff !important;
          }
          .credit-card-icon {
            box-shadow: 0 2px 4px rgba(0,0,0,0.2);
            border-radius: 4px;
          }
        `}
      </style>
    </footer>
  );
}
