const express = require('express');
const router = express.Router();
const db = require('../../config/db');
const authorize = require('../middleware/authMiddleware');

// ADMIN + MANAGER can manage projects
router.get('/', authorize(['ADMIN','MANAGER']), async (req, res) => {
  try {
    const [rows] = await db.query(`SELECT * FROM projects`);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching projects' });
  }
});

module.exports = router;
