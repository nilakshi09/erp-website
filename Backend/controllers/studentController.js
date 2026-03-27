const Student = require('../models/Student');
const User = require('../models/User');

// @desc  Get all students
// @route GET /api/students
// @access Private
const getStudents = async (req, res, next) => {
  try {
    const { search, batch, class: cls } = req.query;
    let query = {};

    if (batch) query.batch = batch;
    if (cls) query.class = cls;

    let students = await Student.find(query)
      .populate('userId', 'name email phone avatar')
      .sort('-createdAt');

    if (search) {
      const s = search.toLowerCase();
      students = students.filter(
        (st) =>
          st.userId?.name?.toLowerCase().includes(s) ||
          st.studentId?.toLowerCase().includes(s) ||
          st.rollNumber?.toLowerCase().includes(s)
      );
    }

    res.json({ success: true, count: students.length, data: students });
  } catch (error) {
    next(error);
  }
};

// @desc  Get single student
// @route GET /api/students/:id
// @access Private
const getStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id).populate('userId', 'name email phone');
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
    res.json({ success: true, data: student });
  } catch (error) {
    next(error);
  }
};

// @desc  Create student (also creates user account)
// @route POST /api/students
// @access Private/Admin
const createStudent = async (req, res, next) => {
  try {
    const { name, email, password, batch, class: cls, section, rollNumber, phone, parentName, parentPhone, dateOfBirth, gender, address } = req.body;

    // Create user account
    const user = await User.create({ name, email, password: password || 'student123', role: 'student', phone });

    // Create student profile
    const student = await Student.create({
      userId: user._id,
      batch,
      class: cls,
      section,
      rollNumber,
      parentName,
      parentPhone,
      dateOfBirth,
      gender,
      address,
    });

    res.status(201).json({ success: true, data: await student.populate('userId', 'name email phone') });
  } catch (error) {
    next(error);
  }
};

// @desc  Update student
// @route PUT /api/students/:id
// @access Private/Admin, Teacher
const updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('userId', 'name email phone');

    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
    res.json({ success: true, data: student });
  } catch (error) {
    next(error);
  }
};

// @desc  Delete student
// @route DELETE /api/students/:id
// @access Private/Admin
const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
    await User.findByIdAndDelete(student.userId);
    await student.deleteOne();
    res.json({ success: true, message: 'Student deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStudents, getStudent, createStudent, updateStudent, deleteStudent };
