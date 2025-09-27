import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import Sidebar from "./sidebar";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function WeightTracker() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [baby, setBaby] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const babyId = id || JSON.parse(localStorage.getItem("loggedInBaby"))?.babyId;
        if (!babyId) return navigate("/signin");

        const babyRes = await axios.get(`http://127.0.0.1:5000/api/babies/${babyId}`);
        setBaby(babyRes.data);

        const recordsRes = await axios.get(`http://127.0.0.1:5000/api/clinical/${babyId}`);
        const sortedRecords = recordsRes.data
          .filter(r => r.weight)
          .sort((a, b) => new Date(a.date) - new Date(b.date));
        setRecords(sortedRecords);
      } catch (err) {
        console.error(err);
        alert("Unable to fetch weight data.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  if (loading) return <div style={{ padding: "2rem" }}>Loading Weight Tracker...</div>;
  if (!baby) return <div style={{ padding: "2rem" }}>Baby not found.</div>;

  const data = {
    labels: records.map(r => new Date(r.date).toLocaleDateString()),
    datasets: [
      {
        label: "Weight (kg)",
        data: records.map(r => r.weight),
        borderColor: "#d47304ff",
        backgroundColor: "#b66e21ff",
        tension: 0.3,
        pointRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    scales: {
      y: { beginAtZero: false, title: { display: true, text: "Weight (kg)" }, grid: { color: "rgba(124, 58, 237, 0.1)" } },
      x: { title: { display: true, text: "Date" }, grid: { display: false } },
    },
    plugins: { legend: { display: false } },
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial" }}>
      <Sidebar baby={baby} />
      <section style={{ flex: 1, padding: "2rem" }}>
        <h2>Weight Tracker</h2>

        <div style={{ maxWidth: "800px", marginBottom: "2rem" }}>
          <h3>Weight Records</h3>
          <div style={{ maxHeight: "300px", overflowY: "auto" }}>
            {records.length === 0 && <p>No weight records found.</p>}
            {records.map((rec, idx) => (
              <div key={idx} style={{ display: "flex", justifyContent: "space-between", padding: "1rem", backgroundColor: "#fff", borderRadius: "8px", marginBottom: "0.5rem" }}>
                <div>{new Date(rec.date).toLocaleDateString()}</div>
                <div>{rec.weight} kg</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ maxWidth: "800px" }}>
          <h3>Analysis</h3>
          <Line data={data} options={options} />
        </div>
      </section>
    </div>
  );
}
