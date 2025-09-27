import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/api/medical-records";

export default function MedicalRecords() {
  const { babyId } = useParams();
  const navigate = useNavigate();

  const [baby, setBaby] = useState(null);
  const [records, setRecords] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    clinicDay: "",
    medications: "",
    vaccinations: "",
    doctorRemarks: ""
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, [babyId]);

  const fetchData = async () => {
    try {
      const resBaby = await axios.get(`http://localhost:5000/api/babies/${babyId}`);
      setBaby(resBaby.data);

      const resRecords = await axios.get(`${API}/babies/${babyId}/medical`);
      setRecords(resRecords.data);
    } catch (err) {
      console.error("Fetch error:", err);
      alert("Failed to load medical records");
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const openAddForm = () => {
    setEditingId(null);
    setForm({
      clinicDay: new Date().toISOString().slice(0, 10),
      medications: "",
      vaccinations: "",
      doctorRemarks: ""
    });
    setShowForm(true);
  };

  const openEditForm = (record) => {
    setEditingId(record._id);
    setForm({
      clinicDay: record.clinicDay?.slice(0, 10) || "",
      medications: record.medications.map(m => m.name).join(", "),
      vaccinations: record.vaccinations.map(v => v.name).join(", "),
      doctorRemarks: record.doctorRemarks.map(r => r.remark).join(" || ")
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form };
      if (editingId) {
        await axios.put(`${API}/medical/${editingId}`, payload);
      } else {
        await axios.post(`${API}/babies/${babyId}/medical`, payload);
      }
      setShowForm(false);
      fetchData();
    } catch (err) {
      console.error("Submit error:", err);
      alert("Failed to save record");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    try {
      await axios.delete(`${API}/medical/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  const handleSignOut = () => {
    localStorage.clear();
    navigate("/signin");
  };

  return (
    <div className="medical-page">
      {/* Top bar with Back and Sign Out buttons */}
      <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 20px" }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            backgroundColor: "#b68522ff",
            color: "white",
            padding: "6px 12px",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer"
          }}
        >
          Back
        </button>
        <button
          onClick={handleSignOut}
          style={{
            backgroundColor: "#ff4d4d",
            color: "white",
            padding: "6px 12px",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer"
          }}
        >
          Sign Out
        </button>
      </div>

      {/* Page title */}
      <h2 style={{ textAlign: "center", marginTop: "10px" }}>
        Medical Records {baby ? `— ${baby.name} (${baby.indexNumber})` : ""}
      </h2>

      {/* Add record button */}
      <div style={{ textAlign: "center", margin: "10px 0" }}>
        <button onClick={openAddForm}>Add Record</button>
      </div>

      {/* Modal form */}
      {showForm && (
        <div className="modal">
          <form onSubmit={handleSubmit} className="modal-form">
            <h3>{editingId ? "Edit Record" : "Add Medical Record"}</h3>
            <label>
              Clinic Date
              <input
                type="date"
                name="clinicDay"
                value={form.clinicDay}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Medications (comma-separated)
              <input name="medications" value={form.medications} onChange={handleChange} />
            </label>
            <label>
              Vaccinations (comma-separated)
              <input name="vaccinations" value={form.vaccinations} onChange={handleChange} />
            </label>
            <label>
              Doctor Remarks (separate multiple with " || ")
              <input name="doctorRemarks" value={form.doctorRemarks} onChange={handleChange} />
            </label>
            <div className="modal-actions">
              <button type="submit">Save</button>
              <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Records table */}
      <table>
        <thead>
          <tr>
            <th>Clinic Date</th>
            <th>Medications</th>
            <th>Vaccinations</th>
            <th>Doctor Remarks</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.length === 0 && (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>No records found</td>
            </tr>
          )}
          {records.map(r => (
            <tr key={r._id}>
              <td>{new Date(r.clinicDay).toLocaleDateString()}</td>
              <td>{r.medications.map(m => m.name).join(", ")}</td>
              <td>{r.vaccinations.map(v => v.name).join(", ")}</td>
              <td>{r.doctorRemarks.map(d => d.remark).join(" || ")}</td>
              <td>
                <button onClick={() => openEditForm(r)}>Edit</button>
                <button onClick={() => handleDelete(r._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
