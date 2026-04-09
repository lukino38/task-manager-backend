const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 8083;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory storage (replace with database in production)
let tasks = [];

/**
 * Get all tasks
 */
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

/**
 * Get a single task by ID
 */
app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(task);
});

/**
 * Create a new task
 */
app.post('/api/tasks', (req, res) => {
  const { id, title, description, completed, createdAt, updatedAt, dueDate } = req.body;
  
  if (!id || !title) {
    return res.status(400).json({ error: 'ID and title are required' });
  }

  const newTask = {
    id,
    title,
    description: description || '',
    completed: completed || false,
    createdAt: createdAt || new Date().toISOString(),
    updatedAt: updatedAt || new Date().toISOString(),
    dueDate: dueDate || null,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

/**
 * Update an existing task
 */
app.put('/api/tasks/:id', (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === req.params.id);
  
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const updatedTask = {
    ...tasks[taskIndex],
    ...req.body,
    id: req.params.id, // Ensure ID doesn't change
    updatedAt: new Date().toISOString(),
  };

  tasks[taskIndex] = updatedTask;
  res.json(updatedTask);
});

/**
 * Delete a task
 */
app.delete('/api/tasks/:id', (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === req.params.id);
  
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks.splice(taskIndex, 1);
  res.status(204).send();
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Task Manager API server running on http://localhost:${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api`);
});

// Made with Bob