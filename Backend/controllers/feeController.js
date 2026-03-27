const Fee = require('../models/Fee');

// @desc  Get all fee records
// @route GET /api/fees
// @access Private/Admin, Teacher
const getFees = async (req, res, next) => {
  try {
    const { studentId, status, feeType } = req.query;
    let query = {};
    if (studentId) query.studentId = studentId;
    if (status) query.status = status;
    if (feeType) query.feeType = feeType;

    // Auto mark overdue
    await Fee.updateMany(
      { status: 'pending', dueDate: { $lt: new Date() } },
      { $set: { status: 'overdue' } }
    );

    const fees = await Fee.find(query)
      .populate({ path: 'studentId', populate: { path: 'userId', select: 'name email' } })
      .populate('collectedBy', 'name')
      .sort('-dueDate');

    res.json({ success: true, count: fees.length, data: fees });
  } catch (error) {
    next(error);
  }
};

// @desc  Create fee record
// @route POST /api/fees
// @access Private/Admin
const createFee = async (req, res, next) => {
  try {
    const fee = await Fee.create(req.body);
    res.status(201).json({ success: true, data: fee });
  } catch (error) {
    next(error);
  }
};

// @desc  Mark fee as paid
// @route PUT /api/fees/:id/pay
// @access Private/Admin
const payFee = async (req, res, next) => {
  try {
    const fee = await Fee.findByIdAndUpdate(
      req.params.id,
      { status: 'paid', paidDate: new Date(), collectedBy: req.user._id },
      { new: true }
    );
    if (!fee) return res.status(404).json({ success: false, message: 'Fee record not found' });
    res.json({ success: true, data: fee });
  } catch (error) {
    next(error);
  }
};

// @desc  Update fee record
// @route PUT /api/fees/:id
// @access Private/Admin
const updateFee = async (req, res, next) => {
  try {
    const fee = await Fee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!fee) return res.status(404).json({ success: false, message: 'Fee record not found' });
    res.json({ success: true, data: fee });
  } catch (error) {
    next(error);
  }
};

// @desc  Delete fee record
// @route DELETE /api/fees/:id
// @access Private/Admin
const deleteFee = async (req, res, next) => {
  try {
    const fee = await Fee.findByIdAndDelete(req.params.id);
    if (!fee) return res.status(404).json({ success: false, message: 'Fee record not found' });
    res.json({ success: true, message: 'Fee record deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc  Get fee stats
// @route GET /api/fees/stats
// @access Private/Admin
const getFeeStats = async (req, res, next) => {
  try {
    const stats = await Fee.aggregate([
      { $group: { _id: '$status', total: { $sum: '$amount' }, count: { $sum: 1 } } },
    ]);
    res.json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

module.exports = { getFees, createFee, payFee, updateFee, deleteFee, getFeeStats };
