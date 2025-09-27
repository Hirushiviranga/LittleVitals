const Meal = require("../models/mealrecord");

// Get meals by babyId
exports.getMeals = async (req, res) => {
  try {
    const meals = await Meal.find({ babyId: req.params.babyId });
    res.json(meals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add a meal
exports.addMeal = async (req, res) => {
  try {
    const { babyId, date, mealType, food } = req.body;
    const meal = new Meal({ babyId, date, mealType, food });
    await meal.save();
    res.json(meal);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update a meal
exports.updateMeal = async (req, res) => {
  try {
    const meal = await Meal.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!meal) return res.status(404).json({ message: "Meal not found" });
    res.json(meal);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete a meal
exports.deleteMeal = async (req, res) => {
  try {
    await Meal.findByIdAndDelete(req.params.id);
    res.json({ message: "Meal deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
