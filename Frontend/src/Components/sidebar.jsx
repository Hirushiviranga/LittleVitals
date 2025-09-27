import React from "react";
import { Link, useParams } from "react-router-dom";
import "../styles/sidebar.css";

const Sidebar = ({ baby }) => {
  const { id } = useParams();

  return (
    <div className="sidebar">
      {/* Logo */}
      <div className="logo">
        <i className="fas fa-baby"></i>
      </div>

      {/* Menu Items */}
      <ul className="menu">
        <li>
          <Link to={`/dashboard/${id}`} className="active">
            <i className="fas fa-home"></i> HOME
          </Link>
        </li>
        <li>
          <Link to={`/heighttracking/${id}`}>
            <i className="fas fa-ruler-vertical"></i> HEIGHT
          </Link>
        </li>
        <li>
          <Link to={`/weighttracking/${id}`}>
            <i className="fas fa-weight"></i> WEIGHT
          </Link>
        </li>
        <li>
          <Link to={`/dailymeals/${id}`}>
            <i className="fas fa-lightbulb"></i> MEAL RECORDS
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
