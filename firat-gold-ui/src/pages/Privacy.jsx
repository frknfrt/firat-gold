// src/pages/Privacy.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLock } from '@fortawesome/free-solid-svg-icons';

const Privacy = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-lg border-0 rounded-lg">
            <div className="card-header bg-dark text-white text-center py-4 rounded-top">
              <h1 className="h3 fw-bold mb-0">Gizlilik Politikası</h1>
              <p className="mb-0 text-white-50">Kişisel verilerinizin korunması bizim için önemlidir.</p>
            </div>
            <div className="card-body p-5">
              
              <div className="mb-5">
                <div className="d-flex align-items-center mb-3">
                  <FontAwesomeIcon icon={faLock} className="text-primary me-3 fs-3" />
                  <h2 className="h4 fw-bold mb-0 text-dark">Giriş</h2>
                </div>
                <p className="text-muted">
                  Bu gizlilik politikası, FRT Altın Kuyumculuk A.Ş. olarak web sitemizi ziyaret eden ve hizmetlerimizden faydalanan siz değerli müşterilerimizin kişisel verilerinin nasıl toplandığı, kullanıldığı ve korunduğu hakkında bilgi vermektedir. Sitemizi kullanarak bu politikayı kabul etmiş sayılırsınız.
                </p>
              </div>

              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3 text-dark">Toplanan Bilgiler</h2>
                <p className="text-muted">
                  Sitemizde alışveriş yaptığınızda veya üyelik oluşturduğunuzda aşağıdaki kişisel bilgilerinizi toplarız:
                </p>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex align-items-start">
                    <span className="me-2 text-primary">✓</span>
                    <span className="text-muted">Ad, Soyad, Adres ve İletişim Bilgileri (e-posta, telefon)</span>
                  </li>
                  <li className="list-group-item d-flex align-items-start">
                    <span className="me-2 text-primary">✓</span>
                    <span className="text-muted">Ödeme bilgileri (kredi kartı bilgileri, sadece ödeme işlemi için kullanılır ve kaydedilmez)</span>
                  </li>
                  <li className="list-group-item d-flex align-items-start">
                    <span className="me-2 text-primary">✓</span>
                    <span className="text-muted">Alışveriş geçmişi ve tercihleri</span>
                  </li>
                </ul>
              </div>
              
              <div className="mb-5">
                <h2 className="h4 fw-bold mb-3 text-dark">Bilgilerin Kullanımı</h2>
                <p className="text-muted">
                  Toplanan veriler aşağıdaki amaçlarla kullanılır:
                </p>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex align-items-start">
                    <span className="me-2 text-success">✓</span>
                    <span className="text-muted">Siparişlerinizi işlemek ve teslimatını sağlamak</span>
                  </li>
                  <li className="list-group-item d-flex align-items-start">
                    <span className="me-2 text-success">✓</span>
                    <span className="text-muted">Müşteri hizmetleri ve destek sağlamak</span>
                  </li>
                  <li className="list-group-item d-flex align-items-start">
                    <span className="me-2 text-success">✓</span>
                    <span className="text-muted">Sizi kampanyalar ve duyurulardan haberdar etmek (izniniz dahilinde)</span>
                  </li>
                </ul>
              </div>

              <div className="alert alert-info" role="alert">
                <h5 className="fw-bold d-inline-block mb-1">Güvenlik ve Veri Koruma</h5>
                <p className="mb-0 small">
                  Kişisel verilerinizin güvenliğini sağlamak için SSL sertifikası ve diğer gerekli teknik önlemleri almaktayız.
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
