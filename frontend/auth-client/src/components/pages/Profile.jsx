import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import "../../styles/Auth.css";

export default function Profile({ setIsAuthenticated }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/auth/profile")
      .then(res => setUser(res.data))
      .catch(() => {
        setIsAuthenticated(false);
        navigate("/login", { replace: true });
      });
  }, []);

  const logout = async () => {
    await api.post("/auth/logout");
    setIsAuthenticated(false); // 🔥 update auth state
    navigate("/login", { replace: true });
  };

  if (!user) return <h2 style={{color:"white"}}>Loading...</h2>;

  return (
    <div className="auth-container profile-card">
      <h2>My Profile</h2>
      <p><strong>Name:</strong> {user.fullName}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Address:</strong> {user.address}</p>
      <p><strong>Date Of Birth:</strong> {user.dateOfBirth}</p>
      <p><strong>Gender:</strong> {user.gender}</p>

      <button className="auth-btn logout-btn" onClick={logout}>
        Logout
      </button>
    </div>
  );
}