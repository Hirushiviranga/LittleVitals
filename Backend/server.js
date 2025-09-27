const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

// Routes
const adminRoutes = require('./routes/adminRoutes');
const babyRoutes = require('./routes/babyRoutes');
const medicalRoutes = require('./routes/medicalRecordRoutes');
const app = express();
const PORT = process.env.PORT || 5000;
const mealRoutes = require("./routes/mealRecordRoutes");
const clinicalDataRoutes = require('./routes/clinicalDataRoutes');


// Connect to database
connectDB();

// Middleware

app.use(cors({
  origin: 'http://localhost:5173', 
  credentials: true
}));
//app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/admin', adminRoutes);
app.use("/api/babies", require("./routes/babyRoutes"));
app.use('/api/clinical', require('./routes/clinicalDataRoutes'));
app.use('/api/medical-records', medicalRoutes);
app.use("/api/meals", mealRoutes);


// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running successfully' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
