const express = require('express');
const router = express.Router();
const db = require('../../config/db');
const authorize = require('../middleware/authMiddleware');

// ✅ Only ADMIN can manage users
router.post('/', authorize(['ADMIN']), async (req, res) => {
  const { name, email, role } = req.body;
  try {
    const [result] = await db.query(
      `INSERT INTO users (name, email, role) VALUES (?, ?, ?)`,
      [name, email, role]
    );
    res.json({ id: result.insertId, name, email, role });
  } catch (err) {
    res.status(500).json({ message: 'Error creating user' });
  }
});

router.get('/', authorize(['ADMIN']), async (req, res) => {
  try {
    const [rows] = await db.query(`SELECT * FROM users`);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching users' });
  }
});

module.exports = router;



