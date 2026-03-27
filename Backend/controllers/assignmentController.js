const Assignment = require('../models/Assignment');

// @desc  Get all assignments
// @route GET /api/assignments
// @access Private
const getAssignments = async (req, res, next) => {
  try {
    const { batch, subject } = req.query;
    let query = {};
    if (batch) query.batch = batch;
    if (subject) query.subject = subject;

    const assignments = await Assignment.find(query)
      .populate('createdBy', 'name role')
      .sort('-createdAt');

    res.json({ success: true, count: assignments.length, data: assignments });
  } catch (error) {
    next(error);
  }
};

// @desc  Get single assignment
// @route GET /api/assignments/:id
// @access Private
const getAssignment = async (req, res, next) => {
  try {
    const assignment = await Assignment.findById(req.params.id)
      .populate('createdBy', 'name')
      .populate('submissions.studentId');
    if (!assignment) return res.status(404).json({ success: false, message: 'Assignment not found' });
    res.json({ success: true, data: assignment });
  } catch (error) {
    next(error);
  }
};

// @desc  Create assignment
// @route POST /api/assignments
// @access Private/Admin, Teacher
const createAssignment = async (req, res, next) => {
  try {
    const assignment = await Assignment.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: assignment });
  } catch (error) {
    next(error);
  }
};

// @desc  Submit assignment (student)
// @route POST /api/assignments/:id/submit
// @access Private/Student
const submitAssignment = async (req, res, next) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ success: false, message: 'Assignment not found' });

    const { studentId, notes, fileUrl } = req.body;

    const alreadySubmitted = assignment.submissions.find(
      (s) => s.studentId?.toString() === studentId
    );
    if (alreadySubmitted) {
      return res.status(400).json({ success: false, message: 'Assignment already submitted' });
    }

    assignment.submissions.push({ studentId, notes, fileUrl, submittedAt: new Date() });
    await assignment.save();

    res.json({ success: true, message: 'Assignment submitted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc  Update assignment
// @route PUT /api/assignments/:id
// @access Private/Admin, Teacher
const updateAssignment = async (req, res, next) => {
  try {
    const assignment = await Assignment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!assignment) return res.status(404).json({ success: false, message: 'Assignment not found' });
    res.json({ success: true, data: assignment });
  } catch (error) {
    next(error);
  }
};

// @desc  Delete assignment
// @route DELETE /api/assignments/:id
// @access Private/Admin, Teacher
const deleteAssignment = async (req, res, next) => {
  try {
    const assignment = await Assignment.findByIdAndDelete(req.params.id);
    if (!assignment) return res.status(404).json({ success: false, message: 'Assignment not found' });
    res.json({ success: true, message: 'Assignment deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAssignments, getAssignment, createAssignment, submitAssignment, updateAssignment, deleteAssignment };
