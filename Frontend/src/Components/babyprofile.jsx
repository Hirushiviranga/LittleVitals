import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/api/babies";

const BabyProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [baby, setBaby] = useState(null);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBaby();
  }, [id]);

  async function fetchBaby() {
    try {
      const res = await axios.get(`${API}/${id}`);
      setBaby(res.data);
      setForm({
        name: res.data.name,
        indexNumber: res.data.indexNumber,
        motherName: res.data.motherName || "",
        fatherName: res.data.fatherName || "",
        dob: res.data.dob ? res.data.dob.split("T")[0] : "",
        gender: res.data.gender || "Male",
        birthWeight: res.data.birthWeight || "",
        birthHeight: res.data.birthHeight || "",
        mobileNumber: res.data.mobileNumber || "",
        email: res.data.email || ""
      });
      setLoading(false);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch baby");
      navigate("/babyrecords");
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleUpdate(e) {
    e.preventDefault();
    try {
      await axios.put(`${API}/${id}`, {
        ...form,
        birthWeight: Number(form.birthWeight),
        birthHeight: Number(form.birthHeight)
      });
      alert("Baby updated successfully");
      fetchBaby();
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.error || "Update failed");
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div className="baby-profile-page">
      <h1>Baby Profile: {baby.name}</h1>

      <form onSubmit={handleUpdate}>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Index Number
          <input name="indexNumber" value={form.indexNumber} onChange={handleChange} required />
        </label>
        <label>
          Mother's Name
          <input name="motherName" value={form.motherName} onChange={handleChange} />
        </label>
        <label>
          Father's Name
          <input name="fatherName" value={form.fatherName} onChange={handleChange} />
        </label>
        <label>
          DOB
          <input name="dob" type="date" value={form.dob} onChange={handleChange} required />
        </label>
        <label>
          Gender
          <select name="gender" value={form.gender} onChange={handleChange}>
            <option>Male</option>
            <option>Female</option>
          </select>
        </label>
        <label>
          Birth Weight (kg)
          <input name="birthWeight" value={form.birthWeight} onChange={handleChange} />
        </label>
        <label>
          Birth Height (cm)
          <input name="birthHeight" value={form.birthHeight} onChange={handleChange} />
        </label>
        <label>
          Mobile
          <input name="mobileNumber" value={form.mobileNumber} onChange={handleChange} />
        </label>
        <label>
          Email
          <input name="email" value={form.email} onChange={handleChange} />
        </label>

        <button type="submit">Update</button>
        <button type="button" onClick={() => navigate("/babyrecords")}>Back</button>
      </form>
    </div>
  );
};

export default BabyProfile;

