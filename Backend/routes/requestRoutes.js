const express = require('express');
const {
  createRequest,
  getRequestStats,
  getRequestAnalytics,
  getRequests,
  updateRequestStatus,
} = require('../controllers/requestController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createRequest);
router.get('/stats', protect, adminOnly, getRequestStats);
router.get('/analytics', protect, adminOnly, getRequestAnalytics);
router.get('/', protect, adminOnly, getRequests);
router.patch('/:id/status', protect, adminOnly, updateRequestStatus);

module.exports = router;
