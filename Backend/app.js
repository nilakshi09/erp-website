const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const orderRoutes = require('./routes/orderRoutes');
const requestRoutes = require('./routes/requestRoutes');
const contactRoutes = require('./routes/contactRoutes');

// Express app without listen(), shared by server.js (local) and Frontend/api/index.js (Vercel).
const app = express();

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API is running' });
});

app.get('/api/auth/config', (req, res) => {
  res.json({ googleClientId: process.env.GOOGLE_CLIENT_ID || null });
});

// Serverless instances start cold, so make sure the database is ready before any route runs.
app.use('/api', async (req, res, next) => {
  if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET is not set');
    return res.status(503).json({ message: 'Server is not configured yet. Please try again later.' });
  }
  try {
    await connectDB();
    return next();
  } catch (error) {
    console.error(`Database connection failed: ${error.message}`);
    return res.status(503).json({ message: 'Database is unavailable. Please try again later.' });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/contact', contactRoutes);

module.exports = app;
