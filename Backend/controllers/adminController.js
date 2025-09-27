const Admin = require('../models/admin.js');

// Initialize admin (run once)
exports.initAdmin = async (req, res) => {
  try {
    // Extract indexNumber and password from request body
    const { indexNumber, password } = req.body;

    // Validate required fields
    if (!indexNumber || !password) {
      return res.status(400).json({ message: "Index number and password are required" });
    }

    // Check if an admin already exists with the given indexNumber
    const existingAdmin = await Admin.findOne({ indexNumber });
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    // Create new admin instance
    const admin = new Admin({ indexNumber, password });

    // Save admin to the database
    await admin.save();

    // Respond with success message and the created admin's ID
    res.status(201).json({ message: "Admin created successfully", adminId: admin._id });
  } catch (error) {
    // Log the error for debugging
    console.error(error);

    // Return internal server error response
    res.status(500).json({ message: "Internal server error" });
  }
};


// Admin login
exports.loginAdmin = async (req, res) => {
  try {
    const { indexNumber, password } = req.body;

    if (!indexNumber || !password) {
      return res.status(400).json({ message: "Index number and password required" });
    }

    const admin = await Admin.findOne({ indexNumber });
    if (!admin) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Plain-text password comparison
    if (password !== admin.password) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.status(200).json({
      message: "Login successful",
      admin: {
        id: admin._id,
        indexNumber: admin.indexNumber
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all admins
exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find().select("-password");
    res.json(admins);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
