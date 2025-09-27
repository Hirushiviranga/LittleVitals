import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../styles/clinicaldata.css";

const BABY_API = "http://localhost:5000/api/babies";
const CLINICAL_API = "http://localhost:5000/api/clinical";

const ClinicalData = () => {
  const navigate = useNavigate();
  const { babyId } = useParams();
  const [baby, setBaby] = useState(null);
  const [records, setRecords] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ date: "", weight: "", height: "" });
  const [editId, setEditId] = useState(null); // track which record is being edited
  const [editForm, setEditForm] = useState({ weight: "", height: "" });

  useEffect(() => {
    if (babyId) fetchData();
  }, [babyId]);

  const fetchData = async () => {
    try {
      const resBaby = await axios.get(`${BABY_API}/${babyId}`);
      setBaby(resBaby.data);

      const resRecords = await axios.get(`${CLINICAL_API}/${babyId}`);
      setRecords(resRecords.data);
    } catch (err) {
      console.error("Failed to fetch data:", err.response?.data || err);
      alert("Failed to load baby or clinical data.");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.date || !form.weight || !form.height) {
      alert("Please fill all fields.");
      return;
    }
    try {
      await axios.post(CLINICAL_API, {
        babyId,
        date: form.date,
        weight: Number(form.weight),
        height: Number(form.height),
      });

      setShowForm(false);
      setForm({ date: "", weight: "", height: "" });
      fetchData();
    } catch (err) {
      console.error("Add error:", err.response?.data || err);
      alert(err?.response?.data?.error || "Failed to add record.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    try {
      await axios.delete(`${CLINICAL_API}/${id}`);
      fetchData();
    } catch (err) {
      console.error("Delete error:", err.response?.data || err);
      alert("Delete failed.");
    }
  };

  const handleEditClick = (record) => {
    setEditId(record._id);
    setEditForm({ weight: record.weight, height: record.height });
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (id) => {
    if (!editForm.weight || !editForm.height) return;
    try {
      await axios.put(`${CLINICAL_API}/${id}`, {
        weight: Number(editForm.weight),
        height: Number(editForm.height),
      });
      setEditId(null);
      fetchData();
    } catch (err) {
      console.error("Update error:", err.response?.data || err);
      alert(err?.response?.data?.error || "Update failed.");
    }
  };

  const calcBMI = (weight, height) => {
    if (!weight || !height) return "-";
    return (weight / Math.pow(height / 100, 2)).toFixed(2);
  };

  return (
    <div className="clinical-data-page">
      {/* Top bar */}
      <div className="top-bar">
        <button
          onClick={() => navigate(-1)}
          style={{
            backgroundColor: "#b68522ff",
            color: "white",
            padding: "6px 12px",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Back
        </button>
      </div>

      <h1>Clinical Data for {baby?.name || "Loading..."}</h1>
      <div className="nav-buttons">
        <button onClick={() => navigate("/babyrecords")}>Baby Records</button>
        <button onClick={() => navigate(`/medical/${babyId}`)}>Medical Records</button>
      </div>
      <button onClick={() => setShowForm(true)}>Add Record</button>

      {/* Add Record Modal */}
      {showForm && (
        <div className="modal">
          <form className="modal-form" onSubmit={handleAdd}>
            <h3>Add Clinical Record</h3>
            <label>
              Date
              <input type="date" name="date" value={form.date} onChange={handleChange} required />
            </label>
            <label>
              Weight (kg)
              <input type="number" name="weight" value={form.weight} onChange={handleChange} required />
            </label>
            <label>
              Height (cm)
              <input type="number" name="height" value={form.height} onChange={handleChange} required />
            </label>
            <div className="modal-actions">
              <button type="submit">Save</button>
              <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Records Table */}
      <table className="clinical-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Weight (kg)</th>
            <th>Height (cm)</th>
            <th>BMI</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.length > 0 ? (
            records.map((r) => (
              <tr key={r._id}>
                <td>{new Date(r.date).toLocaleDateString()}</td>
                <td>
                  {editId === r._id ? (
                    <input
                      type="number"
                      name="weight"
                      value={editForm.weight}
                      onChange={handleEditChange}
                    />
                  ) : (
                    r.weight
                  )}
                </td>
                <td>
                  {editId === r._id ? (
                    <input
                      type="number"
                      name="height"
                      value={editForm.height}
                      onChange={handleEditChange}
                    />
                  ) : (
                    r.height
                  )}
                </td>
                <td>{calcBMI(editId === r._id ? editForm.weight : r.weight, editId === r._id ? editForm.height : r.height)}</td>
                <td>
                  {editId === r._id ? (
                    <>
                      <button onClick={() => handleUpdate(r._id)}>Save</button>
                      <button onClick={() => setEditId(null)}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => handleEditClick(r)}>Edit</button>
                      <button onClick={() => handleDelete(r._id)}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>No records found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ClinicalData;

