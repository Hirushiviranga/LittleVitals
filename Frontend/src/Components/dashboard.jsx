import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/dashboard.css";
import Baby from "../images/baby.png";
import  Father from "../images/father.png";
import Mother from "../images/mother.png";
import Calendar from "../images/calendar.png";
import Weight from "../images/scaler.png";
import Height from "../images/ruler.jpg";
import Contact from "../images/phone.png";  


function Dashboard() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [baby, setBaby] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Use URL param ID or fallback to localStorage
        const babyId = id || JSON.parse(localStorage.getItem("loggedInBaby"))?.babyId;
        if (!babyId) {
          setError("No baby ID found. Please login again.");
          navigate("/signin");
          return;
        }

        // Fetch baby info
        const babyRes = await axios.get(`http://127.0.0.1:5000/api/babies/${babyId}`);
        setBaby(babyRes.data);

        // Fetch clinical records
        const recordsRes = await axios.get(`http://127.0.0.1:5000/api/clinical/${babyId}`);
        setRecords(recordsRes.data);

      } catch (err) {
        console.error(err);
        setError("Unable to fetch baby data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error || !baby) return <div className="error">{error || "Baby not found"}</div>;

  return (
    <div className="dashboard-page">
      <main className="main-content">
        <div className="profile-header">
          <div className="profile-info">
            <h1 className="name">{baby.name?.toUpperCase()}</h1>
            <h2 className="age">{baby.dob ? calculateAge(baby.dob) : "Age not available"}</h2>
          </div>
          <div className="profile-pic-container">
            <img src={Baby} alt="Baby" className="profile-pic" />
            </div>
        </div>

        <div className="content-grid">
          <div className="left-panel">
            <Card title="DATE OF BIRTH" value={baby.dob} icon={Calendar} />
            <Card title="MOTHER" value={baby.motherName} icon={Mother} />
            <Card title="FATHER" value={baby.fatherName} icon={Father} />
            <Card title="BIRTH WEIGHT" value={`${baby.birthWeight || "N/A"} kg`} icon={Weight} />
            <Card title="BIRTH HEIGHT" value={`${baby.birthHeight || "N/A"} cm`} icon={Height} />
            <Card title="CONTACT" value={`${baby.mobileNumber || "N/A"} / ${baby.email || "N/A"}`} icon={Contact} />
          </div>

          <div className="right-panel">
            <RecordTable title="CLINICAL RECORDS" records={records} />
          </div>
        </div>
      </main>
    </div>
  );
}

// Card component
const Card = ({ title, value, icon }) => (
  <div className="card">
    <div className="card-header">
      <img src={icon} alt={title} className="icon" />
      <span className="card-title">{title}</span>
    </div>
    <div className="card-value">{value || "Not provided"}</div>
  </div>
);

// Records table
const RecordTable = ({ title, records }) => (
  <div className="record-section">
    <h3 className="section-title">{title}</h3>
    <table>
      <thead>
        <tr>
          <th>DATE</th>
          <th>HEIGHT</th>
          <th>WEIGHT</th>
          
        </tr>
      </thead>
      <tbody>
        {records.map((r, i) => (
          <tr key={i}>
            <td>{new Date(r.date).toLocaleDateString()}</td>
            <td>{r.height || "-"}</td>
            <td>{r.weight || "-"}</td>
            
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// Calculate age in months
function calculateAge(dob) {
  const birthDate = new Date(dob);
  const today = new Date();
  let months = (today.getFullYear() - birthDate.getFullYear()) * 12;
  months -= birthDate.getMonth();
  months += today.getMonth();
  return `${months} months`;
}

export default Dashboard;




