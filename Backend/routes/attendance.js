const express = require('express');
const router = express.Router();
const { getAttendance, markBulkAttendance, getAttendanceStats } = require('../controllers/attendanceController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.get('/', getAttendance);
router.get('/stats/:studentId', getAttendanceStats);
router.post('/bulk', authorize('admin', 'teacher'), markBulkAttendance);

module.exports = router;
