// src/infrastructure/mysql/taskRepository.js
const db = require('./db');
class TaskRepository {
  async create(task) {
    const [result] = await db.query(
      "INSERT INTO tasks (title, description, priority, status, assignee, due_date) VALUES (?, ?, ?, ?, ?, ?)",
      [task.title, task.description, task.priority, task.status, task.assignee, task.due_date]
    );
    return { id: result.insertId, ...task };
  }
}
module.exports = TaskRepository;
