const Exam = require('../models/Exam');

// @desc  Get exams
// @route GET /api/exams
// @access Private
const getExams = async (req, res, next) => {
  try {
    const { batch, subject } = req.query;
    let query = {};
    if (batch) query.batch = batch;
    if (subject) query.subject = subject;

    const exams = await Exam.find(query).populate('createdBy', 'name').sort('-date');
    res.json({ success: true, count: exams.length, data: exams });
  } catch (error) {
    next(error);
  }
};

// @desc  Create exam
// @route POST /api/exams
// @access Private/Admin, Teacher
const createExam = async (req, res, next) => {
  try {
    const exam = await Exam.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: exam });
  } catch (error) {
    next(error);
  }
};

// @desc  Add/update results
// @route PUT /api/exams/:id/results
// @access Private/Admin, Teacher
const addResults = async (req, res, next) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) return res.status(404).json({ success: false, message: 'Exam not found' });

    const { results } = req.body; // [{studentId, obtainedMarks, grade, remarks}]

    results.forEach((r) => {
      const existing = exam.results.find((er) => er.studentId?.toString() === r.studentId);
      if (existing) {
        existing.obtainedMarks = r.obtainedMarks;
        existing.grade = r.grade || getGrade(r.obtainedMarks, exam.totalMarks);
        existing.remarks = r.remarks;
      } else {
        exam.results.push({
          ...r,
          grade: r.grade || getGrade(r.obtainedMarks, exam.totalMarks),
        });
      }
    });

    await exam.save();
    res.json({ success: true, data: exam });
  } catch (error) {
    next(error);
  }
};

// @desc  Delete exam
// @route DELETE /api/exams/:id
// @access Private/Admin
const deleteExam = async (req, res, next) => {
  try {
    const exam = await Exam.findByIdAndDelete(req.params.id);
    if (!exam) return res.status(404).json({ success: false, message: 'Exam not found' });
    res.json({ success: true, message: 'Exam deleted' });
  } catch (error) {
    next(error);
  }
};

// Helper: compute grade
function getGrade(obtained, total) {
  const pct = (obtained / total) * 100;
  if (pct >= 90) return 'A+';
  if (pct >= 80) return 'A';
  if (pct >= 70) return 'B';
  if (pct >= 60) return 'C';
  if (pct >= 50) return 'D';
  return 'F';
}

module.exports = { getExams, createExam, addResults, deleteExam };
