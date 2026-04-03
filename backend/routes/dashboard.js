const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');
const { protect } = require('../middleware/auth');

router.get('/stats', protect, async (req, res) => {
  try {
    const total = await Enquiry.countDocuments();
    const newEnquiries = await Enquiry.countDocuments({ status: 'New' });
    const contacted = await Enquiry.countDocuments({ status: 'Contacted' });
    const closed = await Enquiry.countDocuments({ status: 'Closed' });

    res.json({
      total,
      new: newEnquiries,
      contacted,
      closed
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
