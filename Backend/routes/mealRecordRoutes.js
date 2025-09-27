const express = require("express");
const router = express.Router();
const MealRecord = require("../models/mealrecord");


// Add a meal
router.post("/", async (req, res) => {
  try {
    const { babyId, date, mealType, food } = req.body;
    const meal = new MealRecord({ babyId, date, mealType, food }); 
    await meal.save();
    res.status(201).json(meal);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


// Get all meals for a baby
router.get("/:babyId", async (req, res) => {
  try {
    const meals = await MealRecord.find({ babyId: req.params.babyId }).sort({ date: -1 }); 
    res.json(meals);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});


// Update a meal
router.put("/:id", async (req, res) => {
  try {
    const { food } = req.body;
    const meal = await MealRecord.findByIdAndUpdate(req.params.id, { food }, { new: true });
    res.json(meal);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Delete a meal
router.delete("/:id", async (req, res) => {
  try {
    await MealRecord.findByIdAndDelete(req.params.id);
    res.json({ message: "Meal deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
