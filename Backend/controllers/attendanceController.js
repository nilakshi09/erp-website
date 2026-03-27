const Attendance = require('../models/Attendance');
const Student = require('../models/Student');

// @desc  Get attendance records
// @route GET /api/attendance
// @access Private
const getAttendance = async (req, res, next) => {
  try {
    const { studentId, date, batch, startDate, endDate } = req.query;
    let query = {};

    if (studentId) query.studentId = studentId;
    if (batch) query.batch = batch;
    if (date) query.date = new Date(date);
    if (startDate && endDate) {
      query.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    const records = await Attendance.find(query)
      .populate({ path: 'studentId', populate: { path: 'userId', select: 'name' } })
      .populate('markedBy', 'name')
      .sort('-date');

    res.json({ success: true, count: records.length, data: records });
  } catch (error) {
    next(error);
  }
};

// @desc  Mark attendance (bulk)
// @route POST /api/attendance/bulk
// @access Private/Admin, Teacher
const markBulkAttendance = async (req, res, next) => {
  try {
    const { records, date, batch } = req.body; // records: [{studentId, status}]

    const ops = records.map((r) => ({
      updateOne: {
        filter: { studentId: r.studentId, date: new Date(date) },
        update: { $set: { status: r.status, batch, markedBy: req.user._id, date: new Date(date), studentId: r.studentId } },
        upsert: true,
      },
    }));

    await Attendance.bulkWrite(ops);
    res.json({ success: true, message: `Attendance marked for ${records.length} students` });
  } catch (error) {
    next(error);
  }
};

// @desc  Get attendance stats for a student
// @route GET /api/attendance/stats/:studentId
// @access Private
const getAttendanceStats = async (req, res, next) => {
  try {
    const { studentId } = req.params;
    const total = await Attendance.countDocuments({ studentId });
    const present = await Attendance.countDocuments({ studentId, status: 'present' });
    const absent = await Attendance.countDocuments({ studentId, status: 'absent' });
    const late = await Attendance.countDocuments({ studentId, status: 'late' });
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

    res.json({ success: true, data: { total, present, absent, late, percentage } });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAttendance, markBulkAttendance, getAttendanceStats };
