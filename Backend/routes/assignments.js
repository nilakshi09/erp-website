const express = require('express');
const router = express.Router();
const { getAssignments, getAssignment, createAssignment, submitAssignment, updateAssignment, deleteAssignment } = require('../controllers/assignmentController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.get('/', getAssignments);
router.get('/:id', getAssignment);
router.post('/', authorize('admin', 'teacher'), createAssignment);
router.post('/:id/submit', authorize('student'), submitAssignment);
router.put('/:id', authorize('admin', 'teacher'), updateAssignment);
router.delete('/:id', authorize('admin', 'teacher'), deleteAssignment);

module.exports = router;
