// src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Bootstrap CSS ve JS
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// AuthProvider'ı içe aktarıyoruz
import AuthProvider from "./context/AuthContext"; 

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // AuthProvider ile App bileşenini sarmalıyoruz
  <AuthProvider>
    <App />
  </AuthProvider>
);