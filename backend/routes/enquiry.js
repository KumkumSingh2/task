const express = require('express');
const { check, validationResult } = require('express-validator');
const Enquiry = require('../models/Enquiry');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', [auth, check('name', 'Name is required').notEmpty(), check('email', 'Email is required').isEmail(), check('phone', 'Phone is required').notEmpty(), check('message', 'Message is required').notEmpty(), check('status', 'Status invalid').isIn(['New','Contacted','Closed'])], async (req, res) => {
  const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { name, email, phone, message, status } = req.body;
  try { const enquiry = new Enquiry({ name, email, phone, message, status, user: req.user.id }); await enquiry.save(); res.json(enquiry);} catch (err){ console.error(err.message); res.status(500).send('Server error'); }
});

router.get('/', auth, async (req, res) => {
  try { const enquiries = await Enquiry.find({ user: req.user.id }).sort({ createdAt: -1 }); res.json(enquiries);} catch (err){ console.error(err.message); res.status(500).send('Server error'); }
});

router.get('/stats', auth, async (req, res) => {
  try {
    const total = await Enquiry.countDocuments({ user: req.user.id });
    const newCount = await Enquiry.countDocuments({ user: req.user.id, status: 'New' });
    const contacted = await Enquiry.countDocuments({ user: req.user.id, status: 'Contacted' });
    const closed = await Enquiry.countDocuments({ user: req.user.id, status: 'Closed' });
    res.json({ total, new: newCount, contacted, closed });
  } catch (err) { console.error(err.message); res.status(500).send('Server error'); }
});

router.put('/:id', [auth, check('status').optional().isIn(['New','Contacted','Closed'])], async (req, res) => {
  const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try { const enquiry = await Enquiry.findOne({ _id: req.params.id, user: req.user.id }); if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' });
    const fields = ['name','email','phone','message','status']; fields.forEach(field => { if (req.body[field] !== undefined) enquiry[field] = req.body[field]; });
    await enquiry.save(); res.json(enquiry);
  } catch (err) { console.error(err.message); if (err.kind==='ObjectId') return res.status(404).json({ message:'Enquiry not found' }); res.status(500).send('Server error'); }
});

router.delete('/:id', auth, async (req, res) => {
  try { const enquiry = await Enquiry.findOneAndDelete({ _id: req.params.id, user: req.user.id }); if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' }); res.json({ message: 'Enquiry removed' }); } catch (err) { console.error(err.message); if (err.kind==='ObjectId') return res.status(404).json({ message:'Enquiry not found' }); res.status(500).send('Server error'); }
});

module.exports = router;
