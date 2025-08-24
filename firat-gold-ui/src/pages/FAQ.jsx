// src/pages/FAQ.jsx
import React from 'react';

// Sıkça sorulan sorular ve cevapları için örnek veri
// Bu veriler daha sonra bir backend'den veya CMS'ten çekilebilir.
const faqData = [
  {
    id: 1,
    question: "Siparişimi ne zaman alırım?",
    answer: "Siparişleriniz, genellikle 1-3 iş günü içerisinde kargoya teslim edilmektedir. Kargo firmasının yoğunluğuna göre teslimat süresi değişebilir. Tahmini teslimat süresi 2-5 iş günüdür."
  },
  {
    id: 2,
    question: "Kargo takibini nasıl yapabilirim?",
    answer: "Siparişiniz kargoya verildiğinde, size bir takip numarası içeren e-posta gönderilecektir. Bu takip numarası ile kargo firmasının web sitesinden siparişinizin durumunu takip edebilirsiniz."
  },
  {
    id: 3,
    question: "Hangi ödeme yöntemlerini kabul ediyorsunuz?",
    answer: "Web sitemiz üzerinden kredi kartı, banka kartı ve banka havalesi ile ödeme yapabilirsiniz. Kapıda ödeme seçeneğimiz bulunmamaktadır."
  },
  {
    id: 4,
    question: "Ürün iadesi veya değişimi yapabilir miyim?",
    answer: "Evet, kullanılmamış ve orijinal ambalajında olan ürünlerinizi, teslim tarihinden itibaren 14 gün içerisinde iade veya değişim yapabilirsiniz. İade süreci hakkında detaylı bilgi için lütfen Müşteri Hizmetleri sayfamızı ziyaret edin."
  },
  {
    id: 5,
    question: "Ürünleriniz garanti kapsamında mı?",
    answer: "Tüm ürünlerimiz, üretim hatalarına karşı garantilidir. Garanti koşulları ürünle birlikte gönderilen sertifikada belirtilmektedir. Kullanıcı hatasından kaynaklanan sorunlar garanti kapsamı dışındadır."
  }
];

export default function FAQ() {
  return (
    <div className="container py-5 my-5">
      <h2 className="text-center fw-bold mb-5 text-dark">Sıkça Sorulan Sorular</h2>
      
      <div className="accordion" id="faqAccordion">
        {faqData.map((item) => (
          <div className="accordion-item shadow-sm mb-3 rounded" key={item.id}>
            <h2 className="accordion-header" id={`heading${item.id}`}>
              <button
                className="accordion-button collapsed fw-semibold text-dark"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${item.id}`}
                aria-expanded="false"
                aria-controls={`collapse${item.id}`}
              >
                {item.question}
              </button>
            </h2>
            <div
              id={`collapse${item.id}`}
              className="accordion-collapse collapse"
              aria-labelledby={`heading${item.id}`}
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body text-muted">
                {item.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
