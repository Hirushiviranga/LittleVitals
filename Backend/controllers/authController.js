const Admin = require('../models/admin');
const Baby = require('../models/Baby');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';

// Admin login
exports.adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }
    
    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    const validPassword = await admin.comparePassword(password);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ id: admin._id, username: admin.username, role: 'admin' }, JWT_SECRET);
    res.json({ 
      token, 
      admin: { 
        id: admin._id, 
        username: admin.username 
      } 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Baby login
exports.babyLogin = async (req, res) => {
  try {
    const { index_number, password } = req.body;
    
    if (!index_number || !password) {
      return res.status(400).json({ error: 'Index number and password are required' });
    }
    
    const baby = await Baby.findById(index_number);
    if (!baby) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    const validPassword = await baby.comparePassword(password);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ 
      id: baby._id, 
      name: baby.name,
      role: 'baby' 
    }, JWT_SECRET);
    
    res.json({ 
      token, 
      baby: { 
        _id: baby._id, 
        name: baby.name 
      } 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};