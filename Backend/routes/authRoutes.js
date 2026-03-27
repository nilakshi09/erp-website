const express = require('express');
const { register, login, getClients } = require('../controllers/authController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/clients', protect, adminOnly, getClients);

module.exports = router;
