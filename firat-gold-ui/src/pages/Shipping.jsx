// src/pages/Shipping.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShippingFast, faBoxOpen, faTruckLoading, faSearch } from '@fortawesome/free-solid-svg-icons';

const Shipping = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-lg border-0 rounded-lg">
            <div className="card-header bg-dark text-white text-center py-4 rounded-top">
              <h1 className="h3 fw-bold mb-0">Kargo ve Teslimat</h1>
              <p className="mb-0 text-white-50">Siparişinizin size nasıl ulaşacağına dair tüm detaylar.</p>
            </div>
            <div className="card-body p-5">
              
              {/* Kargo Süreleri Bölümü */}
              <div className="mb-5">
                <div className="d-flex align-items-center mb-3">
                  <FontAwesomeIcon icon={faShippingFast} className="text-primary me-3 fs-3" />
                  <h2 className="h4 fw-bold mb-0 text-dark">Kargo Süreleri</h2>
                </div>
                <p className="text-muted">
                  Siparişiniz, onaylandıktan sonra en geç 2 iş günü içinde kargoya verilir. Teslimat süresi, kargo firmasının yoğunluğuna ve teslimat adresinize bağlı olarak değişebilir.
                </p>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex justify-content-between align-items-center">
                    İstanbul içi teslimat
                    <span className="badge bg-primary rounded-pill">1-2 İş Günü</span>
                  </li>
                  <li className="list-group-item d-flex justify-content-between align-items-center">
                    Diğer şehirler
                    <span className="badge bg-primary rounded-pill">2-4 İş Günü</span>
                  </li>
                </ul>
              </div>

              {/* Kargo Ücreti Bölümü */}
              <div className="mb-5">
                <div className="d-flex align-items-center mb-3">
                  <FontAwesomeIcon icon={faBoxOpen} className="text-success me-3 fs-3" />
                  <h2 className="h4 fw-bold mb-0 text-dark">Kargo Ücreti</h2>
                </div>
                <p className="text-muted">
                  Belirli bir tutarın üzerindeki siparişlerinizde kargo ücretsizdir.
                </p>
                <div className="bg-light p-3 rounded mt-3">
                  <p className="mb-1 fw-semibold text-dark">Sabit Kargo Ücreti: ₺1500,00</p>
                  <p className="mb-0 fw-semibold text-dark">₺5000 ve üzeri siparişlerde kargo ücretsizdir.</p>
                </div>
              </div>

              {/* Kargo Takibi Bölümü */}
              <div className="mb-5">
                <div className="d-flex align-items-center mb-3">
                  <FontAwesomeIcon icon={faSearch} className="text-info me-3 fs-3" />
                  <h2 className="h4 fw-bold mb-0 text-dark">Sipariş Takibi</h2>
                </div>
                <p className="text-muted">
                  Siparişiniz kargoya verildiğinde, size SMS ve e-posta ile bilgilendirme yapılacaktır. Bu mesajda yer alan takip numarası ile kargonuzun durumunu ilgili kargo firmasının web sitesinden takip edebilirsiniz.
                </p>
              </div>

              {/* Önemli Not Bölümü */}
              <div className="alert alert-warning text-center" role="alert">
                <FontAwesomeIcon icon={faTruckLoading} className="me-2" />
                <h4 className="fw-bold d-inline-block mb-0">Önemli Not</h4>
                <p className="mb-0 mt-2 small">
                  Resmi tatillerde ve hafta sonlarında verilen siparişler, takip eden ilk iş gününde işleme alınır.
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shipping;
