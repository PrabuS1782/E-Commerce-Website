import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import '../pages/CSS/Auth.css';

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('https://e-comm-backend-9tha.onrender.com/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      alert("✅ Login successful");
      navigate("/dashboard");
    } catch (err) {
      alert("❌ Login failed");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Login</h1>
        <form onSubmit={handleLogin}>
          <input type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
          <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
          <button type="submit">Login</button>
        </form>
        <p>Don’t have an account? <span onClick={() => navigate("/register")}>Register</span></p>
      </div>
    </div>
  );
}

export default Login;
