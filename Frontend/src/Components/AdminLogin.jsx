import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/adminLogin.css"; 

const AdminLogin = () => {
  const [index, setIndex] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", {
        indexNumber: index,
        password: password,
      });

      // Store admin info as token
      const admin = res.data.admin;
      localStorage.setItem("adminLoggedIn", JSON.stringify(admin));
      localStorage.setItem("token", admin.id); // Use admin ID as token

      alert("Admin logged in successfully!");

      //  Navigate to BabyRecords page after login
      navigate("/babyrecords"); 
    } catch (err) {
      console.error("Login error:", err.response || err);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="admin-login-container">
      <h2>Admin Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Admin Index Number"
          value={index}
          onChange={(e) => setIndex(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
        <a href="/" className="back-link">Back </a>
      </form>
    </div>
  );
};

export default AdminLogin;
