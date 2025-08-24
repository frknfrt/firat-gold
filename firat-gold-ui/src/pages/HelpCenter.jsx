// src/pages/HelpCenter.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuestionCircle, faShoppingCart, faCreditCard, faTruck, faUndo } from '@fortawesome/free-solid-svg-icons';

const HelpCenter = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-lg border-0 rounded-lg">
            <div className="card-header bg-dark text-white text-center py-4 rounded-top">
              <h1 className="h3 fw-bold mb-0">Yardım Merkezi</h1>
              <p className="mb-0 text-white-50">Sıkça sorulan sorulara göz atabilir veya destek talebinde bulunabilirsiniz.</p>
            </div>
            <div className="card-body p-5">

              <div className="row row-cols-1 row-cols-md-2 g-4">
                {/* FAQ Bölümü */}
                <div className="col">
                  <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body text-center">
                      <FontAwesomeIcon icon={faQuestionCircle} className="text-primary fs-1 mb-3" />
                      <h5 className="card-title fw-bold">Sıkça Sorulan Sorular</h5>
                      <p className="card-text text-muted">En çok merak edilen konulara hızlıca yanıt bulun.</p>
                      <Link to="/faq" className="btn btn-outline-dark mt-auto">Sorulara Göz At</Link>
                    </div>
                  </div>
                </div>

                {/* Sipariş Durumu */}
                <div className="col">
                  <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body text-center">
                      <FontAwesomeIcon icon={faShoppingCart} className="text-success fs-1 mb-3" />
                      <h5 className="card-title fw-bold">Sipariş Takibi</h5>
                      <p className="card-text text-muted">Siparişinizin anlık durumunu ve kargo bilgilerini öğrenin.</p>
                      <Link to="/orders" className="btn btn-outline-dark mt-auto">Siparişlerim</Link>
                    </div>
                  </div>
                </div>

                {/* Ödeme Bilgileri */}
                <div className="col">
                  <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body text-center">
                      <FontAwesomeIcon icon={faCreditCard} className="text-info fs-1 mb-3" />
                      <h5 className="card-title fw-bold">Ödeme Bilgileri</h5>
                      <p className="card-text text-muted">Ödeme yöntemleri ve güvenliği hakkında detaylı bilgi alın.</p>
                      <Link to="/payment-options" className="btn btn-outline-dark mt-auto">Ödeme Seçenekleri</Link>
                    </div>
                  </div>
                </div>

                {/* Kargo ve Teslimat */}
                <div className="col">
                  <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body text-center">
                      <FontAwesomeIcon icon={faTruck} className="text-warning fs-1 mb-3" />
                      <h5 className="card-title fw-bold">Kargo ve Teslimat</h5>
                      <p className="card-text text-muted">Kargo süreleri, ücretleri ve teslimat süreçleri.</p>
                      <Link to="/shipping" className="btn btn-outline-dark mt-auto">Kargo Koşulları</Link>
                    </div>
                  </div>
                </div>
                
                {/* İade ve Değişim */}
                <div className="col">
                  <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body text-center">
                      <FontAwesomeIcon icon={faUndo} className="text-danger fs-1 mb-3" />
                      <h5 className="card-title fw-bold">İade ve Değişim</h5>
                      <p className="card-text text-muted">Ürün iade ve değişim süreçleri hakkında bilgi edinin.</p>
                      <Link to="/returns" className="btn btn-outline-dark mt-auto">İade Koşulları</Link>
                    </div>
                  </div>
                </div>

              </div>

              <hr className="my-5" />

              <div className="text-center">
                <h4 className="fw-bold mb-3">Sorununuz hala çözülmedi mi?</h4>
                <p className="text-muted mb-4">Destek ekibimizle iletişime geçerek hızlıca yardım alabilirsiniz.</p>
                <Link to="/contact" className="btn btn-primary btn-lg">Bize Ulaşın</Link>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
