const express = require('express');
const router = express.Router();
const Placement = require('../models/Placement');
const Application = require('../models/Application');

// Get all placements
router.get('/', async (req, res) => {
  try {
    const placements = await Placement.find({ isActive: true }).sort({ date: 1 });
    res.json(placements);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Apply for a placement
router.post('/apply', async (req, res) => {
  try {
    const { companyName, role, date, package } = req.body;
    const userId = req.user ? req.user.userId : null;

    if (!userId) {
      return res.status(401).json({ message: 'Please log in to apply' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      userId,
      companyName,
      role
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this position' });
    }

    const application = new Application({
      userId,
      companyName,
      role,
      date,
      package
    });

    await application.save();
    res.status(201).json({ message: 'Application submitted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add new placement
router.post('/add', async (req, res) => {
  try {
    const { company, date, role, package } = req.body;
    
    if (!company || !date || !role || !package) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const placement = new Placement({
      company,
      date,
      role,
      package
    });

    await placement.save();
    res.status(201).json(placement);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update placement
router.put('/update/:id', async (req, res) => {
  try {
    const placement = await Placement.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    
    if (!placement) {
      return res.status(404).json({ message: 'Placement not found' });
    }
    
    res.json(placement);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete placement (soft delete)
router.delete('/delete/:id', async (req, res) => {
  try {
    const placement = await Placement.findByIdAndUpdate(
      req.params.id,
      { $set: { isActive: false } },
      { new: true }
    );
    
    if (!placement) {
      return res.status(404).json({ message: 'Placement not found' });
    }
    
    res.json({ message: 'Placement deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;