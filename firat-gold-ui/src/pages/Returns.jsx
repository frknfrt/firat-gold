// src/pages/Returns.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUndoAlt, faClock, faBox, faEnvelope } from '@fortawesome/free-solid-svg-icons';

const Returns = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-lg border-0 rounded-lg">
            <div className="card-header bg-dark text-white text-center py-4 rounded-top">
              <h1 className="h3 fw-bold mb-0">İade ve Değişim Koşulları</h1>
              <p className="mb-0 text-white-50">Memnun kalmadığınız ürünleri kolayca iade edin veya değiştirin.</p>
            </div>
            <div className="card-body p-5">
              
              {/* İade Süresi Bölümü */}
              <div className="mb-5">
                <div className="d-flex align-items-center mb-3">
                  <FontAwesomeIcon icon={faClock} className="text-primary me-3 fs-3" />
                  <h2 className="h4 fw-bold mb-0 text-dark">İade Süresi</h2>
                </div>
                <p className="text-muted">
                  Siparişinizin size teslim edildiği tarihten itibaren 14 gün içerisinde iade veya değişim talebinde bulunabilirsiniz. Bu süreyi aşan talepler kabul edilmemektedir.
                </p>
              </div>

              {/* İade Şartları Bölümü */}
              <div className="mb-5">
                <div className="d-flex align-items-center mb-3">
                  <FontAwesomeIcon icon={faBox} className="text-success me-3 fs-3" />
                  <h2 className="h4 fw-bold mb-0 text-dark">İade Şartları</h2>
                </div>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex align-items-start">
                    <span className="me-2 text-success">✓</span>
                    <span className="text-muted">Ürünün orijinal paketi bozulmamış ve yeniden satılabilir durumda olmalıdır.</span>
                  </li>
                  <li className="list-group-item d-flex align-items-start">
                    <span className="me-2 text-success">✓</span>
                    <span className="text-muted">Tüm aksesuarlar, fatura ve hediye ürünler (varsa) iade paketi içerisinde eksiksiz olarak gönderilmelidir.</span>
                  </li>
                  <li className="list-group-item d-flex align-items-start">
                    <span className="me-2 text-danger">✖</span>
                    <span className="text-muted">Kişiye özel olarak üretilmiş veya üzerinde değişiklik yapılmış ürünlerin iadesi kabul edilmemektedir.</span>
                  </li>
                  <li className="list-group-item d-flex align-items-start">
                    <span className="me-2 text-danger">✖</span>
                    <span className="text-muted">Hijyenik sebeplerden dolayı bazı ürünlerin (örneğin küpe) iadesi kabul edilmemektedir.</span>
                  </li>
                </ul>
              </div>
              
              {/* İade Süreci Bölümü */}
              <div className="mb-5">
                <div className="d-flex align-items-center mb-3">
                  <FontAwesomeIcon icon={faUndoAlt} className="text-info me-3 fs-3" />
                  <h2 className="h4 fw-bold mb-0 text-dark">İade Süreci</h2>
                </div>
                <p className="text-muted">
                  İade talebinizi oluşturmak için lütfen bizimle iletişime geçin. İade adresimiz ve kargo süreciyle ilgili detayları size ileteceğiz. Ürün bize ulaştıktan sonra, şartlara uygunluğu kontrol edilerek en geç 7 iş günü içinde para iadeniz yapılır.
                </p>
                <div className="text-center mt-4">
                  <a href="/contact" className="btn btn-outline-info">
                    <FontAwesomeIcon icon={faEnvelope} className="me-2" />
                    İade Talebi Oluştur
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Returns;
