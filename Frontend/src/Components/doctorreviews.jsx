import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Line } from "react-chartjs-2";
import Baby from "../images/baby.png";
import "../styles/doctorreviews.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function DoctorReviews() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [baby, setBaby] = useState(null);
  const [clinicalRecords, setClinicalRecords] = useState([]);
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const babyId = id || JSON.parse(localStorage.getItem("loggedInBaby"))?.babyId;
        if (!babyId) {
          alert("No baby ID found. Please login again.");
          navigate("/signin");
          return;
        }

        // Fetch baby info
        const babyRes = await axios.get(`http://127.0.0.1:5000/api/babies/${babyId}`);
        setBaby(babyRes.data);

        // Fetch clinical data for BMI
        const clinicalRes = await axios.get(`http://127.0.0.1:5000/api/clinical/${babyId}`);
        setClinicalRecords(clinicalRes.data);

        // Fetch medical records
        const medicalRes = await axios.get(`http://127.0.0.1:5000/api/medical-records/babies/${babyId}/medical`);
        setMedicalRecords(medicalRes.data);

      } catch (err) {
        console.error("Error fetching doctor reviews data:", err);
        alert("Unable to fetch doctor reviews data.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  if (loading) return <div className="loading">Loading Doctor Reviews...</div>;
  if (!baby) return <div className="error">Baby not found</div>;

  // Prepare BMI data from clinical records
  const bmiData = clinicalRecords
    .filter(r => r.height && r.weight)
    .map(r => {
      const heightMeters = r.height / 100;
      return {
        date: new Date(r.date).toLocaleDateString(),
        bmi: +(r.weight / (heightMeters * heightMeters)).toFixed(2),
      };
    });

  const bmiChartData = {
    labels: bmiData.map(d => d.date),
    datasets: [
      {
        label: "BMI",
        data: bmiData.map(d => d.bmi),
        borderColor: "#9a5c11ff",
        backgroundColor: "#b3790dff",
        tension: 0.3,
        pointRadius: 5,
      },
    ],
  };

  const bmiOptions = {
    responsive: true,
    plugins: { legend: { display: true } },
    scales: {
      y: { beginAtZero: false, grid: { color: "rgba(124, 58, 237, 0.1)" } },
      x: { grid: { display: false } },
    },
  };

  return (
    <div className="app">
      <main className="main-content">
        <div className="container-doctor-reviews">
          {/* Left panel: baby info */}
          <div className="left-panel-reviews">
            <div className="profile-card-reviews">
              <div className="profile-header-reviews">
                <div className="profile-text-reviews">
                  <h3 className="profile-name-reviews">{baby.name.toUpperCase()}</h3>
                  <p className="profile-age-reviews">
                    {baby.dob ? Math.floor((new Date() - new Date(baby.dob)) / (1000*60*60*24*30)) : 0} MONTHS
                  </p>
                </div>
                <div className="profile-img-container-reviews">
                  <img src={Baby} alt="Baby" className="profile-img-reviews"/>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: BMI chart, vaccination, medication, remarks */}
          <div className="right-panel-reviews">
            <h2 className="section-title-main-reviews">BMI</h2>
            <div className="bmi-chart">
              <Line data={bmiChartData} options={bmiOptions} />
            </div>

            <div className="section-reviews">
              <h3 className="section-title-sub-reviews">VACCINATIONS</h3>
              <div className="scroll-container-reviews">
                {medicalRecords.map((r, idx) => (
                  <div key={idx} className="record-card">
                    <p className="record-date">{new Date(r.clinicDay).toLocaleDateString()}</p>
                    <p className="record-type">{r.vaccinations.map(v => v.name).join(", ") || "N/A"}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-reviews">
              <h3 className="section-title-sub-reviews">MEDICATIONS</h3>
              <div className="scroll-container-reviews">
                {medicalRecords.map((r, idx) => (
                  <div key={idx} className="record-card">
                    <p className="record-date">{new Date(r.clinicDay).toLocaleDateString()}</p>
                    <p className="record-type">{r.medications.map(m => m.name).join(", ") || "N/A"}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-reviews">
              <h3 className="section-title-sub-reviews">DOCTOR REMARKS</h3>
              <div className="remarks-container">
                {medicalRecords.map((r, idx) => (
                  <div key={idx} className="remark-card">
                    <p className="remark-text">
                      <span className="remark-date">{new Date(r.clinicDay).toLocaleDateString()}</span> - {r.doctorRemarks.map(d => d.remark).join(" || ") || "No remarks"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
