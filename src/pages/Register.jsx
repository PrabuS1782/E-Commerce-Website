import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import '../pages/CSS/Auth.css';

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post("https://e-comm-backend-9tha.onrender.com/auth/register", { username, password, role });
      alert("✅ Registration successful");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("❌ Registration failed");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Register</h1>
        <form onSubmit={handleRegister}>
          <input type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
          <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
          <input type="text" placeholder="Role (user/admin)" onChange={(e) => setRole(e.target.value)} />
          <button type="submit">Register</button>
        </form>
        <p>Already have an account? <span onClick={() => navigate("/")}>Login</span></p>
      </div>
    </div>
  );
}

export default Register;