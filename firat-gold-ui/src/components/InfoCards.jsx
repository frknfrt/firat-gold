// src/components/InfoCards.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuestionCircle, faTruck, faUndo, faLock, faCreditCard, faQuestion } from '@fortawesome/free-solid-svg-icons';

const InfoCards = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold text-dark">Yardım ve Bilgi Merkezi</h2>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          
          {/* Yardım Merkezi Kartı */}
          <div className="col">
            <div className="card h-100 text-center shadow-sm border-0 card-hover-effect">
              <div className="card-body p-4">
                <FontAwesomeIcon icon={faQuestionCircle} className="text-primary fs-2 mb-3" />
                <h5 className="card-title fw-bold">Yardım Merkezi</h5>
                <p className="card-text text-muted">Aklınıza takılan tüm soruların cevapları için.</p>
                <Link to="/help" className="stretched-link"></Link>
              </div>
            </div>
          </div>

          {/* Sıkça Sorulan Sorular Kartı */}
          <div className="col">
            <div className="card h-100 text-center shadow-sm border-0 card-hover-effect">
              <div className="card-body p-4">
                <FontAwesomeIcon icon={faQuestion} className="text-success fs-2 mb-3" />
                <h5 className="card-title fw-bold">Sıkça Sorulan Sorular</h5>
                <p className="card-text text-muted">Merak ettiklerinizi hızlıca öğrenin.</p>
                <Link to="/faq" className="stretched-link"></Link>
              </div>
            </div>
          </div>

          {/* İade Koşulları Kartı */}
          <div className="col">
            <div className="card h-100 text-center shadow-sm border-0 card-hover-effect">
              <div className="card-body p-4">
                <FontAwesomeIcon icon={faUndo} className="text-danger fs-2 mb-3" />
                <h5 className="card-title fw-bold">İade ve Değişim</h5>
                <p className="card-text text-muted">İade ve değişim süreçleri hakkında bilgi alın.</p>
                <Link to="/returns" className="stretched-link"></Link>
              </div>
            </div>
          </div>

          {/* Kargo ve Teslimat Kartı */}
          <div className="col">
            <div className="card h-100 text-center shadow-sm border-0 card-hover-effect">
              <div className="card-body p-4">
                <FontAwesomeIcon icon={faTruck} className="text-warning fs-2 mb-3" />
                <h5 className="card-title fw-bold">Kargo ve Teslimat</h5>
                <p className="card-text text-muted">Siparişinizin size ne zaman ulaşacağını öğrenin.</p>
                <Link to="/shipping" className="stretched-link"></Link>
              </div>
            </div>
          </div>
          
          {/* Gizlilik Politikası Kartı */}
          <div className="col">
            <div className="card h-100 text-center shadow-sm border-0 card-hover-effect">
              <div className="card-body p-4">
                <FontAwesomeIcon icon={faLock} className="text-info fs-2 mb-3" />
                <h5 className="card-title fw-bold">Gizlilik Politikası</h5>
                <p className="card-text text-muted">Kişisel verilerinizin nasıl korunduğunu görün.</p>
                <Link to="/privacy" className="stretched-link"></Link>
              </div>
            </div>
          </div>

          {/* Ödeme Seçenekleri Kartı */}
          <div className="col">
            <div className="card h-100 text-center shadow-sm border-0 card-hover-effect">
              <div className="card-body p-4">
                <FontAwesomeIcon icon={faCreditCard} className="text-secondary fs-2 mb-3" />
                <h5 className="card-title fw-bold">Ödeme Seçenekleri</h5>
                <p className="card-text text-muted">Geçerli ödeme yöntemlerini inceleyin.</p>
                <Link to="/payment-options" className="stretched-link"></Link>
              </div>
            </div>
          </div>

        </div>
      </div>
      <style>
        {`
          .card-hover-effect {
            transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
            cursor: pointer;
          }
          .card-hover-effect:hover {
            transform: translateY(-5px);
            box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
          }
          .stretched-link:hover::after {
            opacity: 1;
          }
        `}
      </style>
    </section>
  );
};

export default InfoCards;
