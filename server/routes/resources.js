const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  res.json({ success: true, resources: [] });
});

router.post('/', auth, async (req, res) => {
  res.status(201).json({ success: true, resource: req.body || {} });
});

module.exports = router;



