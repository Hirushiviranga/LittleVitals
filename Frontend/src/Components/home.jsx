import React from "react";
import { Link, useNavigate } from 'react-router-dom';
import "../styles/home.css";
import Navbar1 from "./navbar1";   
const LittleVitals = () => {
  return (
    <div className="little-vitals-container">
   
      {/* Hero Section */}
      <main className="hero-section">
        <h1 className="hero-title">Little Vitals — Big Care for Little Lives</h1>
        <section className="content-section">
          <div className="image-column">
            <img
              src="https://cdn.builder.io/api/v1/image/assets/e09f38c6c5bb47fd98017c4c3e025f45/52cfe06c2875e639e21f0b62eee2ce19098cec16?placeholderIfAbsent=true"
              className="baby-image"
              alt="Healthcare illustration"
            />
          </div>
          <div className="text-column">
            <p className="main-text">
              From baby's first day to their fifth birthday, we safely store all the cuddly milestones, health checks, and happy growth moments — just for you.
            </p>
          </div>
        </section>
      </main>

     
    
    </div>
  );
};

export default LittleVitals;
