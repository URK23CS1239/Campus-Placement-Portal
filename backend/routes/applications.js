const express = require('express');
const router = express.Router();
const Application = require('../models/Application');

// Get all applications
router.get('/', async (req, res) => {
  try {
    const applications = await Application.find().sort({ appliedAt: -1 });
    res.json(applications);
  } catch (err) {
    console.error('Error fetching applications:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Apply for a position
router.post('/apply', async (req, res) => {
  try {
    console.log('=== New Application Request ===');
    console.log('Request Body:', req.body);
    console.log('Headers:', req.headers);

    const { companyName, role, date, package } = req.body;
    const user = req.user || JSON.parse(req.headers['user-data'] || '{}');

    console.log('Parsed User Data:', user);

    console.log('Creating new application...');
    
    // Create new application
    const application = new Application({
      studentName: user.full_name || user.username || 'Anonymous',
      studentEmail: user.email || 'no-email@example.com',
      companyName,
      role,
      date: new Date(date),
      package,
      status: 'pending'
    });

    console.log('Application document created:', application);

    // Save to database
    const savedApplication = await application.save();
    console.log('Application saved successfully:', savedApplication);
    
    // Verify the save by fetching it back
    const verifiedApplication = await Application.findById(savedApplication._id);
    console.log('Verified saved application:', verifiedApplication);

    res.status(201).json({
      message: 'Application submitted successfully',
      application
    });

  } catch (err) {
    console.error('Error submitting application:', err);
    res.status(500).json({ message: 'Failed to submit application' });
  }
});

module.exports = router;