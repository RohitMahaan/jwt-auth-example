import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import "../../styles/Auth.css";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    dateOfBirth: "",
    gender: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", form);
      alert("Registration Successful!");
      navigate("/login", { replace: true });
    } catch (error) {
      alert("Registration Failed!");
      console.log(error.response?.data);
    }
  };

  return (
    <div className="auth-container">
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input name="fullName" placeholder="Full Name" onChange={handleChange} required />
        </div>
        <div className="input-group">
          <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        </div>
        <div className="input-group">
          <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        </div>
        <div className="input-group">
          <input name="phone" placeholder="Phone" onChange={handleChange} />
        </div>
        <div className="input-group">
          <input name="address" placeholder="Address" onChange={handleChange} />
        </div>
        <div className="input-group">
          <input name="dateOfBirth" type="date" onChange={handleChange} />
        </div>
        <div className="input-group">
          <select name="gender" onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <button type="submit" className="auth-btn">Register</button>
      </form>

      <div className="auth-link">
        Already have an account?{" "}
        <span onClick={() => navigate("/login")}>Login</span>
      </div>
    </div>
  );
}