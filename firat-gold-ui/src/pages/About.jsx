// src/pages/About.jsx
import React from "react";

export default function About() {
  return (
    <div className="container my-5 py-5">
      <div className="row g-5 align-items-center">
        {/* Hakkımızda Ana Bölüm */}
        <div className="col-lg-6">
          <h1 className="fw-bold text-dark mb-4">FRTAltın Hakkında</h1>
          <p className="lead text-muted">
            2025 yılında kurulan FRTAltın, mücevherat sektörüne modern bir dokunuş
            getirme misyonuyla yola çıktı. Kalite, zarafet ve özgünlüğü
            birleştirerek müşterilerimize benzersiz bir alışveriş deneyimi
            sunuyoruz.
          </p>
          <p className="text-muted">
            Her bir ürünümüz, uzman zanaatkarlar tarafından titizlikle
            hazırlanmaktadır. Değerli taşların ve metallerin ışıltısını,
            tasarımlarımızla bir araya getirerek, her anınıza değer katan
            parçalar yaratıyoruz. Amacımız, sadece bir mücevher satmak değil,
            aynı zamanda bir anıyı, bir duyguyu ve bir hikayeyi yaşatmaktır.
          </p>
        </div>
        <div className="col-lg-6">
          <img
            src="https://placehold.co/600x400/ced4da/212529?text=Ekibimiz"
            alt="Ekip çalışması"
            className="img-fluid rounded shadow-sm"
          />
        </div>
      </div>

      {/* Misyon ve Vizyon Bölümü */}
      <div className="row g-5 mt-5 pt-5">
        <div className="col-lg-6 order-lg-2">
          <h3 className="fw-bold text-dark mb-3">Misyonumuz</h3>
          <p className="text-muted">
            Müşterilerimizin kendilerini özel hissetmelerini sağlayacak,
            zamansız tasarımlar ve en yüksek kalitede mücevherler sunmak.
            Dürüstlük ve şeffaflık ilkelerimizden ödün vermeden, sektörde
            güvenilir bir marka olmak.
          </p>
        </div>
        <div className="col-lg-6 order-lg-1">
          <h3 className="fw-bold text-dark mb-3">Vizyonumuz</h3>
          <p className="text-muted">
            Türkiye'nin ve dünyanın önde gelen mücevherat markalarından biri
            olmak. Tasarım ve teknolojiyi birleştirerek, sektördeki yeniliklerin
            öncüsü olmak ve mücevherat sanatını daha geniş kitlelere ulaştırmak.
          </p>
        </div>
      </div>
    </div>
  );
}
