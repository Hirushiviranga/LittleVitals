import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/babyrecords.css";

const API = "http://localhost:5000/api/babies";

const BabyRecords = () => {
  const navigate = useNavigate();
  const [babies, setBabies] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    indexNumber: "",
    motherName: "",
    fatherName: "",
    dob: "",
    gender: "Male",
    birthWeight: "",
    birthHeight: "",
    mobileNumber: "",
    email: "",
    password: "",
  });

  const [editId, setEditId] = useState(null); // track which baby is being edited
  const [editForm, setEditForm] = useState({}); // store editable data

  useEffect(() => {
    fetchBabies();
  }, []);

  const fetchBabies = async () => {
    try {
      const res = await axios.get(API);
      setBabies(res.data);
    } catch (err) {
      console.error("Fetch babies error:", err);
      alert("Failed to load babies.");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name || !form.indexNumber || !form.dob || !form.birthWeight || !form.birthHeight || !form.email || !form.password) {
      alert("Please fill required fields.");
      return;
    }
    try {
      await axios.post(API, {
        ...form,
        birthWeight: Number(form.birthWeight),
        birthHeight: Number(form.birthHeight),
        dob: new Date(form.dob),
      });
      setShowForm(false);
      setForm({
        name: "",
        indexNumber: "",
        motherName: "",
        fatherName: "",
        dob: "",
        gender: "Male",
        birthWeight: "",
        birthHeight: "",
        mobileNumber: "",
        email: "",
        password: "",
      });
      fetchBabies();
    } catch (err) {
      console.error("Create baby error:", err);
      alert(err?.response?.data?.error || "Create failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this baby?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      fetchBabies();
    } catch (err) {
      console.error("Delete baby error:", err);
      alert("Delete failed.");
    }
  };

  const handleEditClick = (baby) => {
    setEditId(baby._id);
    setEditForm({
      name: baby.name,
      indexNumber: baby.indexNumber,
      motherName: baby.motherName,
      fatherName: baby.fatherName,
      dob: baby.dob ? new Date(baby.dob).toISOString().slice(0, 10) : "",
      gender: baby.gender,
      birthWeight: baby.birthWeight,
      birthHeight: baby.birthHeight,
      mobileNumber: baby.mobileNumber,
      email: baby.email,
    });
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (id) => {
    if (!editForm.name || !editForm.indexNumber || !editForm.dob || !editForm.birthWeight || !editForm.birthHeight || !editForm.email) {
      alert("Please fill required fields.");
      return;
    }
    try {
      await axios.put(`${API}/${id}`, {
        ...editForm,
        birthWeight: Number(editForm.birthWeight),
        birthHeight: Number(editForm.birthHeight),
        dob: new Date(editForm.dob),
      });
      setEditId(null);
      fetchBabies();
    } catch (err) {
      console.error("Update baby error:", err);
      alert(err?.response?.data?.error || "Update failed");
    }
  };

  const goToProfile = (id) => {
    navigate(`/clinical/${id}`);
  };

  const handleSignOut = () => {
    navigate("/signin");
  };

  return (
    <div className="baby-records-page">
      {/* Sign Out */}
      <div style={{ textAlign: "right", padding: "10px 20px" }}>
        <button
          onClick={handleSignOut}
          style={{
            backgroundColor: "#ff4d4d",
            color: "white",
            padding: "6px 12px",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Sign Out
        </button>
      </div>

      <h1 style={{ textAlign: "center" }}>Baby Personal Records</h1>
      <div style={{ textAlign: "center", margin: "10px 0" }}>
        <button onClick={() => setShowForm(true)}>Add Baby</button>
      </div>

      {/* Add Baby Modal */}
      {showForm && (
        <div className="modal">
          <form className="modal-form" onSubmit={handleCreate}>
            <h3>Add Baby</h3>
            <label>Name<input name="name" value={form.name} onChange={handleChange} required /></label>
            <label>Index Number<input name="indexNumber" value={form.indexNumber} onChange={handleChange} required /></label>
            <label>Mother's Name<input name="motherName" value={form.motherName} onChange={handleChange} /></label>
            <label>Father's Name<input name="fatherName" value={form.fatherName} onChange={handleChange} /></label>
            <label>Date of Birth<input type="date" name="dob" value={form.dob} onChange={handleChange} required /></label>
            <label>Gender
              <select name="gender" value={form.gender} onChange={handleChange}>
                <option>Male</option>
                <option>Female</option>
              </select>
            </label>
            <label>Birth Weight (kg)<input name="birthWeight" value={form.birthWeight} onChange={handleChange} required /></label>
            <label>Birth Height (cm)<input name="birthHeight" value={form.birthHeight} onChange={handleChange} required /></label>
            <label>Mobile<input name="mobileNumber" value={form.mobileNumber} onChange={handleChange} /></label>
            <label>Email<input type="email" name="email" value={form.email} onChange={handleChange} required /></label>
            <label>Password<input type="password" name="password" value={form.password} onChange={handleChange} required /></label>
            <div className="modal-actions">
              <button type="submit">Save</button>
              <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Babies Table */}
      <table className="baby-table">
        <thead>
          <tr>
            <th>Index</th><th>Name</th><th>DOB</th><th>Mother</th><th>Father</th><th>Mobile</th><th>Email</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {babies.length > 0 ? babies.map(b => (
            <tr key={b._id}>
              <td onClick={() => goToProfile(b._id)} style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }}>
                {editId === b._id ? <input name="indexNumber" value={editForm.indexNumber} onChange={handleEditChange} /> : b.indexNumber || "-"}
              </td>
              <td onClick={() => goToProfile(b._id)} style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }}>
                {editId === b._id ? <input name="name" value={editForm.name} onChange={handleEditChange} /> : b.name}
              </td>
              <td>{editId === b._id ? <input type="date" name="dob" value={editForm.dob} onChange={handleEditChange} /> : (b.dob ? new Date(b.dob).toLocaleDateString() : "-")}</td>
              <td>{editId === b._id ? <input name="motherName" value={editForm.motherName} onChange={handleEditChange} /> : b.motherName || "-"}</td>
              <td>{editId === b._id ? <input name="fatherName" value={editForm.fatherName} onChange={handleEditChange} /> : b.fatherName || "-"}</td>
              <td>{editId === b._id ? <input name="mobileNumber" value={editForm.mobileNumber} onChange={handleEditChange} /> : b.mobileNumber || "-"}</td>
              <td>{editId === b._id ? <input name="email" value={editForm.email} onChange={handleEditChange} /> : b.email || "-"}</td>
              <td>
                {editId === b._id ? (
                  <>
                    <button onClick={() => handleUpdate(b._id)}>Save</button>
                    <button onClick={() => setEditId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEditClick(b)}>Edit</button>
                    <button onClick={() => handleDelete(b._id)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          )) : (
            <tr><td colSpan="8" style={{ textAlign: "center" }}>No babies found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BabyRecords;
