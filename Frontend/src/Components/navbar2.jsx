import React from "react";
import "../styles/navbar2.css";
import { Link } from "react-router-dom";
import Logo from "../images/logo.png";

const Navbar2 = () => {
  // Get logged-in baby ID from localStorage
  const loggedInBaby = JSON.parse(localStorage.getItem("loggedInBaby"));
  const babyId = loggedInBaby?.babyId;

  return (
    <header className="header">
      <img src={Logo} alt="Littlevitals Logo" className="logo" />
      {/* Navigation Links */}
      <nav className="nav">
        <Link to={babyId ? `/dashboard/${babyId}` : "/signin"} className="nav-item">
          DASHBOARD
        </Link>
        <Link to={babyId ? `/weighttracking/${babyId}` : "/signin"} className="nav-item">
          NUTRITION TRACKER
        </Link>
         <Link to={babyId ? `/doctorreviews/${babyId}` : "/signin"} className="nav-item">
          DOCTOR REVIEWS
        </Link>
        <a href="/tips" className="nav-item">TIPS</a>
        <Link to="/signin" className="nav-item sign-out">
          SIGN OUT
        </Link>
      </nav>
    </header>
  );
};

export default Navbar2;
