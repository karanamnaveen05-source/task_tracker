const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const db = require('../../config/db'); // mysql2 pool

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const [rows] = await db.query(
      'SELECT u.id, u.username, u.password, r.name AS role FROM users u JOIN roles r ON u.role_id = r.id WHERE u.username = ? AND u.password = ?',
      [username, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = rows[0];
    const accessToken = jwt.sign({ id: user.id, role: user.role }, 'supersecret', { expiresIn: '15m' });
    const refreshToken = jwt.sign({ id: user.id, role: user.role }, 'refreshsecret', { expiresIn: '7d' });

    res.json({ accessToken, refreshToken, role: user.role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
