const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema({
  babyId: { type: String, required: true },
  date: { type: String, required: true },
  mealType: { type: String, enum: ["Breakfast", "Lunch", "Dinner", "Snacks"], required: true },
  food: { type: String, required: true },
});

module.exports = mongoose.model("Meal", mealSchema);

