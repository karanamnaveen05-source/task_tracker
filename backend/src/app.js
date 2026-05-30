const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());

// ✅ Import routes (make sure each file does `module.exports = router`)
const authRoutes = require('./presentation/routes/authRoutes');
const taskRoutes = require('./presentation/routes/taskRoutes');
const userRoutes = require('./presentation/routes/userRoutes');
const projectRoutes = require('./presentation/routes/projectRoutes');

// ✅ Debug check (optional)
console.log('authRoutes type:', typeof authRoutes);
console.log('taskRoutes type:', typeof taskRoutes);
console.log('userRoutes type:', typeof userRoutes);
console.log('projectRoutes type:', typeof projectRoutes);

// ✅ Mount routes
app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);
app.use('/users', userRoutes);
app.use('/projects', projectRoutes);

module.exports = app;
