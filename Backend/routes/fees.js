const express = require('express');
const router = express.Router();
const { getFees, createFee, payFee, updateFee, deleteFee, getFeeStats } = require('../controllers/feeController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.get('/', getFees);
router.get('/stats', authorize('admin'), getFeeStats);
router.post('/', authorize('admin'), createFee);
router.put('/:id/pay', authorize('admin'), payFee);
router.put('/:id', authorize('admin'), updateFee);
router.delete('/:id', authorize('admin'), deleteFee);

module.exports = router;
