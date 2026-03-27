const express = require('express');
const router = express.Router();
const { getExams, createExam, addResults, deleteExam } = require('../controllers/examController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.get('/', getExams);
router.post('/', authorize('admin', 'teacher'), createExam);
router.put('/:id/results', authorize('admin', 'teacher'), addResults);
router.delete('/:id', authorize('admin'), deleteExam);

module.exports = router;
