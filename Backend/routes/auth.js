const express = require('express');
const router = express.Router();

// Simple in-memory storage
const users = [];

router.post('/register', (req, res) => {
  const { name, email, password, role } = req.body || {};
  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: 'name, email, password, role are required' });
  }
  if (!['admin', 'client'].includes(role)) {
    return res.status(400).json({ message: "role must be 'admin' or 'client'" });
  }

  const exists = users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
  if (exists) return res.status(409).json({ message: 'Email already registered' });

  const user = {
    id: Date.now(),
    name: String(name),
    email: String(email).toLowerCase(),
    password: String(password),
    role,
  };
  users.push(user);

  return res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: 'email and password are required' });

  const user = users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
  if (!user || user.password !== String(password)) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  if (user.role === 'admin') console.log('admin logged in');
  if (user.role === 'client') console.log('client logged in');

  return res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

module.exports = router;
