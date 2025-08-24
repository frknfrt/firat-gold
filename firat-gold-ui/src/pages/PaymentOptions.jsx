// src/pages/PaymentOptions.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCreditCard, faMoneyBillWave, faShieldAlt } from '@fortawesome/free-solid-svg-icons';

const PaymentOptions = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-lg border-0 rounded-lg">
            <div className="card-header bg-dark text-white text-center py-4 rounded-top">
              <h1 className="h3 fw-bold mb-0">Ödeme Seçenekleri</h1>
            </div>
            <div className="card-body p-5">
              
              {/* Kredi / Banka Kartı Bölümü */}
              <div className="card border-primary mb-4">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <FontAwesomeIcon icon={faCreditCard} className="text-primary me-3 fs-3" />
                    <h2 className="h4 fw-bold mb-0 text-dark">Kredi Kartı / Banka Kartı</h2>
                  </div>
                  <p className="text-muted">
                    Siparişinizi güvenli bir şekilde tüm bankaların kredi ve banka kartları ile tamamlayabilirsiniz. Ödemeleriniz, güvenli 3D Secure sistemi ve SSL şifrelemesi ile korunmaktadır.
                  </p>
                  <div className="d-flex flex-wrap gap-3 align-items-center mt-3">
                    <span className="small text-muted fw-bold">Kabul Edilen Kartlar:</span>
                    {/* SVG formatında kredi kartı ikonları */}
                    <div className="d-inline-flex gap-2">
                        <svg width="40" height="25" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" className="credit-card-icon"><path fill="#F2F2F2" d="M180 0H20C8.954 0 0 8.954 0 20v80c0 11.046 8.954 20 20 20h160c11.046 0 20-8.954 20-20V20c0-11.046-8.954-20-20-20z"/><path fill="#FF5F00" d="M30 35H70c2.76 0 5 2.24 5 5v30c0 2.76-2.24 5-5 5H30c-2.76 0-5-2.24-5-5V40c0-2.76 2.24-5 5-5z"/><path fill="#EB001B" d="M75 55c0-11.046 8.954-20 20-20s20 8.954 20 20-8.954 20-20 20-20-8.954-20-20z"/><path fill="#F79F1A" d="M125 55c0-11.046 8.954-20 20-20s20 8.954 20 20-8.954 20-20 20-20-8.954-20-20z"/></svg>
                        <svg width="40" height="25" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" className="credit-card-icon"><path fill="#F2F2F2" d="M180 0H20C8.954 0 0 8.954 0 20v80c0 11.046 8.954 20 20 20h160c11.046 0 20-8.954 20-20V20c0-11.046-8.954-20-20-20z"/><path fill="#0066CC" d="M30 35h50c2.76 0 5 2.24 5 5v30c0 2.76-2.24 5-5 5H30c-2.76 0-5-2.24-5-5V40c0-2.76 2.24-5 5-5z"/><path fill="#FF9900" d="M100 55c0-11.046 8.954-20 20-20s20 8.954 20 20-8.954 20-20 20-20-8.954-20-20z"/><path fill="#848484" d="M155 55c0-11.046 8.954-20 20-20s20 8.954 20 20-8.954 20-20 20-20-8.954-20-20z"/></svg>
                        <svg width="40" height="25" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" className="credit-card-icon"><path fill="#F2F2F2" d="M180 0H20C8.954 0 0 8.954 0 20v80c0 11.046 8.954 20 20 20h160c11.046 0 20-8.954 20-20V20c0-11.046-8.954-20-20-20z"/><path fill="#0066CC" d="M30 35h140c2.76 0 5 2.24 5 5v30c0 2.76-2.24 5-5 5H30c-2.76 0-5-2.24-5-5V40c0-2.76 2.24-5 5-5z"/><path fill="#FFCC00" d="M60 55c0-11.046 8.954-20 20-20s20 8.954 20 20-8.954 20-20 20-20-8.954-20-20z"/></svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Havale / EFT Bölümü */}
              <div className="card border-success mb-4">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <FontAwesomeIcon icon={faMoneyBillWave} className="text-success me-3 fs-3" />
                    <h2 className="h4 fw-bold mb-0 text-dark">Havale / EFT</h2>
                  </div>
                  <p className="text-muted">
                    Siparişinizin toplam tutarını aşağıdaki banka hesabımıza havale/EFT yoluyla da ödeyebilirsiniz. Ödemeyi yaparken sipariş numaranızı açıklama kısmına yazmayı unutmayınız.
                  </p>
                  <div className="bg-light p-3 rounded mt-4">
                    <p className="mb-1 fw-semibold text-dark">Banka Adı: Örnek Bankası</p>
                    <p className="mb-1 fw-semibold text-dark">Hesap Sahibi: FRT Altın Kuyumculuk A.Ş.</p>
                    <p className="mb-0 fw-semibold text-dark">IBAN: TR12 3456 7890 1234 5678 9012 34</p>
                  </div>
                </div>
              </div>

              {/* Güvenlik Bilgisi */}
              <div className="alert alert-info text-center mt-5" role="alert">
                <FontAwesomeIcon icon={faShieldAlt} className="me-2" />
                <h3 className="h5 fw-bold d-inline-block">Güvenli Alışveriş</h3>
                <p className="mb-0 small">
                  Sitemiz, ödemelerinizde en yüksek güvenliği sağlamak için 256-bit SSL sertifikası ve 3D Secure sistemini kullanmaktadır.
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentOptions;
