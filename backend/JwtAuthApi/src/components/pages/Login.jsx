import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import "../../styles/Auth.css";

export default function Login({ setIsAuthenticated }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/login", form);
      setIsAuthenticated(true); // 🔥 update auth state
      navigate("/profile", { replace: true });
    } catch {
      alert("Invalid Credentials!");
    }
  };

  return (
    <div className="auth-container">
      <h2>Welcome Back</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        </div>
        <div className="input-group">
          <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        </div>
        <button type="submit" className="auth-btn">Login</button>
      </form>

      <div className="auth-link">
        Don't have an account?{" "}
        <span onClick={() => navigate("/register")}>Register</span>
      </div>
    </div>
  );
}