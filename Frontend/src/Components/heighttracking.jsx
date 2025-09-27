import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from "chart.js";
import Sidebar from "./sidebar";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function HeightTracking() {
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
          .filter(r => r.height)
          .sort((a, b) => new Date(a.date) - new Date(b.date));
        setRecords(sortedRecords);

      } catch(err){
        console.error(err);
        alert("Unable to fetch height data.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  if (loading) return <div style={{ padding:"2rem" }}>Loading Height Tracker...</div>;
  if (!baby) return <div style={{ padding:"2rem" }}>Baby not found.</div>;

  const chartData = {
    labels: records.map(r => new Date(r.date).toLocaleDateString()),
    datasets: [{
      label: "Height (cm)",
      data: records.map(r => r.height),
      borderColor: "#d4410bff",
      backgroundColor: "#b65321ff",
      tension: 0.3,
      pointRadius: 5
    }]
  };

  const options = {
    responsive: true,
    scales: {
      y: { beginAtZero: false, title: { display: true, text: "Height (cm)" }, grid: { color: "rgba(124,58,237,0.1)" } },
      x: { title: { display: true, text: "Date" }, grid: { display: false } }
    },
    plugins: { legend: { display: false } }
  };

  return (
    <div style={{ display:"flex", minHeight:"100vh", fontFamily:"Arial" }}>
      <Sidebar baby={baby} />
      <section style={{ flex:1, padding:"2rem", display:"flex", flexDirection:"column", alignItems:"center" }}>
        <h2>Height Tracker</h2>

        {/* Records List */}
        <div style={{ width:"100%", maxWidth:"800px", marginBottom:"2rem" }}>
          <h3>Height Records</h3>
          <div style={{ maxHeight:"300px", overflowY:"auto" }}>
            {records.length === 0 && <p>No height records found.</p>}
            {records.map((rec, idx) => (
              <div key={idx} style={{
                display:"flex",
                justifyContent:"space-between",
                padding:"1rem",
                marginBottom:"0.5rem",
                backgroundColor:"#fff",
                borderRadius:"8px",
                boxShadow:"0 2px 4px rgba(0,0,0,0.1)"
              }}>
                <div>{new Date(rec.date).toLocaleDateString()}</div>
                <div>{rec.height} cm</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div style={{ width:"100%", maxWidth:"800px" }}>
          <h3>Height Analysis</h3>
          <div style={{ backgroundColor:"#fff", padding:"1.5rem", borderRadius:"8px", boxShadow:"0 2px 4px rgba(0,0,0,0.1)" }}>
            <Line data={chartData} options={options} />
          </div>
        </div>
      </section>
    </div>
  );
}
