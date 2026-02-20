const express = require('express');
const router = express.Router();
const Todo = require('../model/todo');
const auth = require('../middleware/auth');

// Get all tasks for logged-in user
router.get('/tasks', auth, async (req, res) => {
  try {
    const tasks = await Todo.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create a new task
router.post('/tasks', auth, async (req, res) => {
  try {
    const { title, description, dueDate, priority, status } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }
    const task = new Todo({
      title: title.trim(),
      description: description?.trim() || '',
      dueDate,
      priority: priority || 'medium',
      status: status || 'ongoing',
      userId: req.userId,
    });
    const saved = await task.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Bad request' });
  }
});

// Update a task (only if owned by user)
router.put('/tasks/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Todo.findById(id);
    if (!task) return res.status(404).json({ error: 'Not found' });
    if (task.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    const updates = req.body;
    const updated = await Todo.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Bad request' });
  }
});

// Delete a task (only if owned by user)
router.delete('/tasks/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Todo.findById(id);
    if (!task) return res.status(404).json({ error: 'Not found' });
    if (task.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    await Todo.findByIdAndDelete(id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
