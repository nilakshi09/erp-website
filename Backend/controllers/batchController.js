const Batch = require('../models/Batch');

// @desc  Get all batches
// @route GET /api/batches
// @access Private
const getBatches = async (req, res, next) => {
  try {
    const batches = await Batch.find({})
      .populate('teacher', 'name email')
      .populate('students')
      .sort('-createdAt');
    res.json({ success: true, count: batches.length, data: batches });
  } catch (error) {
    next(error);
  }
};

// @desc  Create batch
// @route POST /api/batches
// @access Private/Admin
const createBatch = async (req, res, next) => {
  try {
    const batch = await Batch.create(req.body);
    res.status(201).json({ success: true, data: batch });
  } catch (error) {
    next(error);
  }
};

// @desc  Update batch (also add/remove students)
// @route PUT /api/batches/:id
// @access Private/Admin
const updateBatch = async (req, res, next) => {
  try {
    const batch = await Batch.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!batch) return res.status(404).json({ success: false, message: 'Batch not found' });
    res.json({ success: true, data: batch });
  } catch (error) {
    next(error);
  }
};

// @desc  Delete batch
// @route DELETE /api/batches/:id
// @access Private/Admin
const deleteBatch = async (req, res, next) => {
  try {
    const batch = await Batch.findByIdAndDelete(req.params.id);
    if (!batch) return res.status(404).json({ success: false, message: 'Batch not found' });
    res.json({ success: true, message: 'Batch deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc  Add student to batch
// @route POST /api/batches/:id/students
// @access Private/Admin
const addStudentToBatch = async (req, res, next) => {
  try {
    const batch = await Batch.findById(req.params.id);
    if (!batch) return res.status(404).json({ success: false, message: 'Batch not found' });
    if (!batch.students.includes(req.body.studentId)) {
      batch.students.push(req.body.studentId);
      await batch.save();
    }
    res.json({ success: true, data: batch });
  } catch (error) {
    next(error);
  }
};

module.exports = { getBatches, createBatch, updateBatch, deleteBatch, addStudentToBatch };
