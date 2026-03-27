const Service = require('../models/Service');

const seedServices = [
  { name: 'Student Management', price: 999, category: 'school', description: 'Manage student profiles and lifecycle.' },
  { name: 'Attendance System', price: 799, category: 'school', description: 'Track daily attendance and reports.' },
  { name: 'Fee Management', price: 899, category: 'school', description: 'Manage fee collection and dues.' },
  { name: 'Exam & Results', price: 1099, category: 'school', description: 'Handle exams, marks and report cards.' },
  { name: 'Batch Management', price: 899, category: 'coaching', description: 'Manage coaching batches and schedules.' },
  { name: 'Test Series', price: 999, category: 'coaching', description: 'Create and manage test series.' },
  { name: 'Assignment Module', price: 699, category: 'coaching', description: 'Distribute and track assignments.' },
  { name: 'Performance Analytics', price: 1199, category: 'coaching', description: 'Analyze performance and progress.' },
];

async function getAllServices(req, res) {
  try {
    const count = await Service.countDocuments();
    if (count === 0) {
      await Service.insertMany(seedServices);
    }

    const services = await Service.find().sort({ createdAt: 1 });
    return res.json({ services });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch services', error: error.message });
  }
}

module.exports = { getAllServices };

