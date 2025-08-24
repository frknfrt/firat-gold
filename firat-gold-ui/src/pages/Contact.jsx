// src/pages/Contact.jsx
import React, { useState } from "react";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Form doğrulama
    if (Object.values(formData).some((value) => value.trim() === "")) {
      toast.error("Lütfen tüm alanları doldurun.");
      return;
    }

    // Backend'e gönderme simülasyonu
    console.log("Form verileri:", formData);
    toast.success("Mesajınız başarıyla gönderildi!");

    // Formu sıfırla
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="container py-5 my-5">
      <div className="row g-5 justify-content-center">
        {/* İletişim Formu */}
        <div className="col-lg-7">
          <h2 className="fw-bold mb-4 text-dark text-center">Bize Ulaşın</h2>
          <form onSubmit={handleSubmit} className="p-4 rounded shadow-sm bg-light">
            <p className="text-center text-muted mb-4">
                Sadece online satış yapıyoruz, ancak tüm sorularınız için bize
                aşağıdaki formdan veya iletişim bilgilerimizden ulaşabilirsiniz.
            </p>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Adınız Soyadınız</label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email Adresiniz</label>
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="subject" className="form-label">Konu</label>
              <input
                type="text"
                className="form-control"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">Mesajınız</label>
              <textarea
                className="form-control"
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <button type="submit" className="btn btn-dark w-100">
              Gönder
            </button>
          </form>
        </div>

        {/* İletişim Bilgileri */}
        <div className="col-lg-4">
          <div className="p-4 rounded shadow-sm bg-white h-100 d-flex flex-column justify-content-center">
            <h4 className="fw-bold mb-4 text-dark text-center">Bize Ulaşın</h4>
            <p className="d-flex align-items-center mb-3">
              <FontAwesomeIcon icon={faPhone} className="me-3 text-dark" />
              <span>+90 (555) 123 45 67</span>
            </p>
            <p className="d-flex align-items-center mb-3">
              <FontAwesomeIcon icon={faEnvelope} className="me-3 text-dark" />
              <span>destek@frtaltin.com</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
