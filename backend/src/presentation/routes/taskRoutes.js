const express = require('express');
const router = express.Router();
const db = require('../../config/db');

// Create Task
router.post('/', async (req, res) => {
  const { title, description, priority, assignee_id, due_date } = req.body;

  if (!title) return res.status(400).json({ message: 'Title is required' });

  try {
    const [result] = await db.query(
      `INSERT INTO tasks (title, description, priority, status, assignee_id, due_date)
       VALUES (?, ?, ?, 'TODO', ?, ?)`,
      [title, description, priority, assignee_id, due_date]
    );
    res.json({ id: result.insertId, title, description, priority, status: 'TODO', assignee_id, due_date });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating task' });
  }
});

// List Tasks with pagination + filters
router.get('/', async (req, res) => {
  const { page = 1, limit = 10, status, priority, assignee } = req.query;
  const offset = (page - 1) * limit;

  let query = `SELECT * FROM tasks WHERE 1=1`;
  let params = [];

  if (status) { query += ` AND status = ?`; params.push(status); }
  if (priority) { query += ` AND priority = ?`; params.push(priority); }
  if (assignee) { query += ` AND assignee_id = ?`; params.push(assignee); }

  query += ` LIMIT ? OFFSET ?`;
  params.push(parseInt(limit), parseInt(offset));

  try {
    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching tasks' });
  }
});

// Update Task Status (with enforced transitions)
router.put('/:id/status', async (req, res) => {
  const { id } = req.params;
  const { newStatus, userRole, userId } = req.body;

  // Allowed transitions
  const transitions = {
    TODO: ['IN_PROGRESS', 'BLOCKED'],
    IN_PROGRESS: ['IN_REVIEW', 'BLOCKED'],
    IN_REVIEW: ['DONE', 'BLOCKED'],
    DONE: [],
    BLOCKED: []
  };

  try {
    const [[task]] = await db.query(`SELECT * FROM tasks WHERE id = ?`, [id]);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (!transitions[task.status].includes(newStatus)) {
      return res.status(400).json({ message: `Invalid transition from ${task.status} to ${newStatus}` });
    }

    // Only assignee or MANAGER can advance
    if (task.assignee_id !== userId && userRole !== 'MANAGER') {
      return res.status(403).json({ message: 'Not authorized to change status' });
    }

    await db.query(`UPDATE tasks SET status = ? WHERE id = ?`, [newStatus, id]);
    res.json({ message: 'Status updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating status' });
  }
});

// Update full task
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  let { title, description, priority, status, assignee_id, due_date, userRole, userId } = req.body;

  try {
    // Ensure due_date is in MySQL format
    if (due_date) {
      const d = new Date(due_date);
      due_date = d.toISOString().slice(0, 19).replace('T', ' ');
    }

    // Check if task exists
    const [[task]] = await db.query(`SELECT * FROM tasks WHERE id = ?`, [id]);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    // Authorization
    if (task.assignee_id !== parseInt(userId) && userRole !== 'MANAGER' && userRole !== 'ADMIN') {
      return res.status(403).json({ message: 'Not authorized to update this task' });
    }

    // Update query
    await db.query(
      `UPDATE tasks 
       SET title = ?, description = ?, priority = ?, status = ?, assignee_id = ?, due_date = ?
       WHERE id = ?`,
      [title, description, priority, status, assignee_id, due_date, id]
    );

    res.json({
      id,
      title,
      description,
      priority,
      status,
      assignee_id,
      due_date
    });
  } catch (err) {
    console.error('Update error:', err);
    res.status(500).json({ message: 'Error updating task', error: err.message });
  }
});

module.exports = router;
