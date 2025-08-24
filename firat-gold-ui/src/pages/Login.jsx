// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLogin) {
      // Giriş işlemi
      if (email === "" || password === "") {
        toast.error("Lütfen e-posta ve şifre alanlarını doldurun.");
        return;
      }
      try {
        const response = await axios.post(
          "http://localhost:8080/api/auth/login",
          { username: email, password } // backend UserService.username bazlı
        );

        const { token } = response.data;

        localStorage.setItem("token", token); // JWT token localStorage'da
        toast.success("Giriş başarılı!");
        navigate("/dashboard"); // Dashboard sayfasına yönlendir
      } catch (error) {
        const errorMessage =
          error.response?.data?.message || "Giriş sırasında bir hata oluştu.";
        toast.error(errorMessage);
        console.error("API hatası:", error.response?.data);
      }
    } else {
      // Kayıt işlemi
      if (name === "" || email === "" || password === "") {
        toast.error("Lütfen tüm alanları doldurun.");
        return;
      }
      try {
        const response = await axios.post(
          "http://localhost:8080/api/auth/register",
          { username: name, email, password, role: "CUSTOMER" } // backend DTO uyumlu
        );
        toast.success("Kayıt başarılı! Giriş yapabilirsiniz.");
        setIsLogin(true);
      } catch (error) {
        const errorMessage =
          error.response?.data?.message || "Kayıt sırasında bir hata oluştu.";
        toast.error(errorMessage);
        console.error("API hatası:", error.response?.data);
      }
    }
  };

  return (
    <div className="container my-5 py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">
          <div className="card shadow-lg border-0 rounded-lg mt-5 p-4">
            <div className="card-header bg-white text-center">
              <h3 className="fw-light my-4">
                {isLogin ? "Giriş Yap" : "Kayıt Ol"}
              </h3>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                {!isLogin && (
                  <div className="form-floating mb-3">
                    <input
                      className="form-control"
                      id="inputName"
                      type="text"
                      placeholder="Ad Soyad"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                    <label htmlFor="inputName">Ad Soyad</label>
                  </div>
                )}
                <div className="form-floating mb-3">
                  <input
                    className="form-control"
                    id="inputEmail"
                    type="text"
                    placeholder="Email veya Username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <label htmlFor="inputEmail">Kullanıcı Adı / Email</label>
                </div>
                <div className="form-floating mb-3">
                  <input
                    className="form-control"
                    id="inputPassword"
                    type="password"
                    placeholder="Şifre"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <label htmlFor="inputPassword">Şifre</label>
                </div>
                <div className="d-flex align-items-center justify-content-between mt-4 mb-0">
                  <button className="btn btn-dark w-100" type="submit">
                    {isLogin ? "Giriş Yap" : "Kayıt Ol"}
                  </button>
                </div>
              </form>
            </div>
            <div className="card-footer text-center py-3 bg-white">
              <div className="small">
                {isLogin ? (
                  <>
                    Hesabın yok mu?{" "}
                    <span
                      onClick={() => setIsLogin(false)}
                      className="text-decoration-underline"
                      style={{ cursor: "pointer" }}
                    >
                      Kayıt Ol!
                    </span>
                  </>
                ) : (
                  <>
                    Zaten hesabın var mı?{" "}
                    <span
                      onClick={() => setIsLogin(true)}
                      className="text-decoration-underline"
                      style={{ cursor: "pointer" }}
                    >
                      Giriş Yap!
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
