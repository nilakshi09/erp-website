const express = require('express');
const router = express.Router();
const { getBatches, createBatch, updateBatch, deleteBatch, addStudentToBatch } = require('../controllers/batchController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.get('/', getBatches);
router.post('/', authorize('admin'), createBatch);
router.put('/:id', authorize('admin'), updateBatch);
router.delete('/:id', authorize('admin'), deleteBatch);
router.post('/:id/students', authorize('admin'), addStudentToBatch);

module.exports = router;
