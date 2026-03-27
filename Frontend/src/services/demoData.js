export const demoStudents = [
  { _id: 'st-1', userId: { name: 'Aarav Mehta', email: 'aarav@example.com' }, studentId: 'NGS001', class: '10', section: 'A', batch: 'Science Alpha' },
  { _id: 'st-2', userId: { name: 'Siya Kapoor', email: 'siya@example.com' }, studentId: 'NGS002', class: '9', section: 'B', batch: 'Foundation Beta' },
  { _id: 'st-3', userId: { name: 'Rohan Iyer', email: 'rohan@example.com' }, studentId: 'NGS003', class: '11', section: 'A', batch: 'JEE Prime' },
];

export const demoAttendance = [
  { _id: 'at-1', studentId: { userId: { name: 'Aarav Mehta' } }, batch: 'Science Alpha', status: 'present', date: new Date().toISOString() },
  { _id: 'at-2', studentId: { userId: { name: 'Siya Kapoor' } }, batch: 'Foundation Beta', status: 'late', date: new Date().toISOString() },
  { _id: 'at-3', studentId: { userId: { name: 'Rohan Iyer' } }, batch: 'JEE Prime', status: 'absent', date: new Date().toISOString() },
];

export const demoFees = [
  { _id: 'fee-1', studentId: { userId: { name: 'Aarav Mehta', email: 'aarav@example.com' } }, feeType: 'Tuition', amount: 25000, status: 'paid', dueDate: new Date().toISOString() },
  { _id: 'fee-2', studentId: { userId: { name: 'Siya Kapoor', email: 'siya@example.com' } }, feeType: 'Transport', amount: 12000, status: 'pending', dueDate: new Date().toISOString() },
];

export const demoAssignments = [
  { _id: 'as-1', title: 'Trigonometry Worksheet', subject: 'Math', batch: 'Science Alpha', dueDate: new Date().toISOString(), submissions: [{}, {}] },
  { _id: 'as-2', title: 'Chemical Bonding Notes', subject: 'Chemistry', batch: 'JEE Prime', dueDate: new Date().toISOString(), submissions: [{}] },
];

export const demoBatches = [
  { _id: 'ba-1', name: 'Science Alpha', subject: 'Physics', teacher: { name: 'Karan Singh' }, students: [{}, {}, {}] },
  { _id: 'ba-2', name: 'Foundation Beta', subject: 'Mathematics', teacher: { name: 'Naina Shah' }, students: [{}, {}] },
];

export const demoExams = [
  { _id: 'ex-1', title: 'Unit Test 2', subject: 'Physics', batch: 'Science Alpha', totalMarks: 100, date: new Date().toISOString(), results: [{}, {}] },
  { _id: 'ex-2', title: 'Mock Test', subject: 'Chemistry', batch: 'JEE Prime', totalMarks: 120, date: new Date().toISOString(), results: [{}] },
];
