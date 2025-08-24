import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  const bannerImage = "/images/hero2.jpg"; // Bu yolu kendi banner görselinizle değiştirin

  return (
    <div
      className="position-relative d-flex align-items-center justify-content-center text-center"
      style={{
        backgroundImage: `url(${bannerImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "80vh",
        color: "#fff",
        // Elizi sitesindeki gibi, çok hafif bir gölge efekti ekledim.
        boxShadow: "inset 0 0 100px rgba(0,0,0,0.1)",
      }}
    >
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <h1 className="display-4 fw-bold text-dark mb-3">Zarafetin Simgesi</h1>
        <p className="lead text-dark mb-4">
          En değerli anlarınız için özel tasarımlar.
        </p>
        <Link
          to="/shop"
          className="btn btn-outline-dark btn-lg fw-bold"
        >
          Koleksiyonu Keşfet
        </Link>
      </div>
    </div>
  );
}