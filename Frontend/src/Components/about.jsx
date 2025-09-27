import React from 'react';
import '../styles/about.css'; 
import { Link } from 'react-router-dom';
import Navbar1 from './navbar1';

function About() {
  return (
    <div className="app-container">
     
      <main className="main-about">
        <div className="welcome-section">
          <h1 className="welcome-title">Welcome to HappyHearts Hospital – where every heartbeat matters from the very first moment.</h1>
          <p className="welcome-text">
            At HappyHearts, we specialize in newborn and early childhood care, supporting your baby's journey from birth to 5 years old with compassion, science, and innovation. Our hospital is not just a place of healing—it's a place where families grow, and infants receive the best possible start in life.
          </p>
          <p className="welcome-text">
            With a team of experienced pediatricians, nutritionists, developmental experts, and dedicated caregivers, we offer a seamless combination of medical care, parental education, and digital record-keeping. From birth records and growth tracking to nutrition guidance and developmental milestones, everything is organized to empower both parents and healthcare providers.
          </p>
          <p className="welcome-text">
            We understand the unique needs of every child and are committed to supporting both the physical and emotional wellness of your family. Whether you're a new parent or preparing for your baby's next clinic visit, we are here to ensure you feel informed, supported, and connected every step of the way.
          </p>
        </div>
      </main>
      
    </div>
  );
}

export default About;