import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Sidebar from "./sidebar";
import "../styles/dailymeals.css";

const DailyMeals = () => {
  const { id: babyId } = useParams(); 
  const mealOptions = ["Breakfast", "Lunch", "Dinner", "Snacks"];
  const API = "http://localhost:5000/api/meals";

  const [meals, setMeals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ date: "", mealType: "Breakfast", food: "" });
  const [editId, setEditId] = useState(null);

  // Fetch meals from DB
  useEffect(() => {
    if (!babyId) return;
    axios
      .get(`${API}/${babyId}`)
      .then((res) => setMeals(res.data))
      .catch((err) => console.log(err));
  }, [babyId]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSave = async () => {
    if (!formData.date || !formData.food) return;

    try {
      if (editId) {
        // Update meal
        const res = await axios.put(`${API}/${editId}`, { ...formData });
        setMeals((prev) => prev.map((m) => (m._id === editId ? res.data : m)));
        setEditId(null);
      } else {
        // Add new meal
        const res = await axios.post(API, { ...formData, babyId });
        setMeals((prev) => [...prev, res.data]);
      }
      setFormData({ date: "", mealType: "Breakfast", food: "" });
      setShowForm(false);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      setMeals((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const handleEdit = (meal) => {
    setFormData({ date: meal.date, mealType: meal.mealType, food: meal.food });
    setEditId(meal._id);
    setShowForm(true);
  };

  // Group meals by date
  const mealsByDate = {};
  meals.forEach((m) => {
    if (!mealsByDate[m.date])
      mealsByDate[m.date] = { Breakfast: [], Lunch: [], Dinner: [], Snacks: [] };
    mealsByDate[m.date][m.mealType].push(m);
  });

  return (
    <div className="daily-meals-page-wrapper">
      <Sidebar babyId={babyId} />
      <div className="daily-meals-page-content">
        <h2>Daily Meals Tracker</h2>
        <button className="add-meal-btn" onClick={() => setShowForm(true)}>
          ➕ Add Meal
        </button>

        {showForm && (
          <div className="popup-form">
            <h3>{editId ? "Edit Meal" : "Add Meal"}</h3>
            <label>Date:</label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} />

            <label>Meal Type:</label>
            <select name="mealType" value={formData.mealType} onChange={handleChange}>
              {mealOptions.map((meal) => (
                <option key={meal} value={meal}>
                  {meal}
                </option>
              ))}
            </select>

            <label>Food:</label>
            <input type="text" name="food" value={formData.food} onChange={handleChange} />

            <div className="form-actions">
              <button onClick={handleSave}>{editId ? "Update" : "Add"}</button>
              <button onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        <table className="meals-table">
          <thead>
            <tr>
              <th>Date</th>
              {mealOptions.map((meal) => (
                <th key={meal}>{meal}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.keys(mealsByDate).map((date) => (
              <tr key={date}>
                <td>{date}</td>
                {mealOptions.map((mealType) => (
                  <td key={mealType}>
                    {mealsByDate[date][mealType].length > 0 ? (
                      mealsByDate[date][mealType].map((m) => (
                        <div key={m._id} className="meal-item">
  {m.food}
  {/* Edit icon only */}
  <button
    className="icon-btn"
    onClick={() => handleEdit(m)}
    title="Edit"
  >
    ✏️
  </button>
  {/* Delete icon only */}
  <button
    className="icon-btn"
    onClick={() => handleDelete(m._id)}
    title="Delete"
  >
    🗑️
  </button>
</div>

                    
                      ))
                    ) : (
                      <button
                        className="add-meal-cell-btn"
                        onClick={() => {
                          setFormData({ date, mealType, food: "" });
                          setEditId(null);
                          setShowForm(true);
                        }}
                      >
                        ➕ 
                      </button>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DailyMeals;
