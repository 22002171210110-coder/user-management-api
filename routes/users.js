const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const validateUser = require('../middleware/validation');

// In-memory database for users
let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 30 },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25 }
];

let nextId = 3;

// GET - Retrieve all users
router.get('/', (req, res) => {
  res.json(users);
});

// GET - Retrieve a specific user by ID
router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.json(user);
});

// POST - Create a new user (requires authentication)
router.post('/', authenticate, validateUser, (req, res) => {
  const { name, email, age } = req.body;
  
  // Check if email already exists
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already exists' });
  }
  
  const newUser = {
    id: nextId++,
    name: name || 'Unknown',
    email,
    age: age || 0
  };
  
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT - Update a user (requires authentication)
router.put('/:id', authenticate, validateUser, (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  // Check if new email already exists for a different user
  if (req.body.email && req.body.email !== user.email) {
    if (users.find(u => u.email === req.body.email)) {
      return res.status(400).json({ error: 'Email already exists' });
    }
  }
  
  // Update user properties
  if (req.body.name) user.name = req.body.name;
  if (req.body.email) user.email = req.body.email;
  if (req.body.age !== undefined) user.age = req.body.age;
  
  res.json(user);
});

// DELETE - Delete a user (requires authentication)
router.delete('/:id', authenticate, (req, res) => {
  const userIndex = users.findIndex(u => u.id === parseInt(req.params.id));
  
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const deletedUser = users.splice(userIndex, 1);
  res.json({ message: 'User deleted', user: deletedUser[0] });
});

module.exports = router;
