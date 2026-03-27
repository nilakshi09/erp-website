import { motion } from 'framer-motion';
import { BookOpen, CalendarCheck, Users, CheckSquare, Clock, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const upcomingClasses = [
  { batch: 'Batch A — Physics', time: '9:00 AM', students: 32, status: 'upcoming' },
  { batch: 'Batch B — Chemistry', time: '11:00 AM', students: 28, status: 'upcoming' },
  { batch: 'Batch C — Math', time: '2:00 PM', students: 35, status: 'upcoming' },
];

export default function TeacherDashboard() {
  const { user } = useAuth();

  const cards = [
    { label: 'Classes Today', value: 3, icon: CalendarCheck, color: 'from-blue-500 to-blue-600' },
    { label: 'Total Students', value: 95, icon: Users, color: 'from-purple-500 to-purple-600' },
    { label: 'Pending Assignments', value: 4, icon: BookOpen, color: 'from-orange-500 to-orange-600' },
    { label: 'Submissions Today', value: 18, icon: CheckSquare, color: 'from-green-500 to-green-600' },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-8">
      <motion.div variants={fadeUp} className="page-header">
        <div>
          <h1 className="section-heading">Teacher Dashboard</h1>
          <p className="section-subheading">Good morning, {user?.name?.split(' ')[0]} 👋</p>
        </div>
        <Link to="/dashboard/assignments" className="btn-primary text-sm">
          <Plus className="w-4 h-4" /> New Assignment
        </Link>
      </motion.div>

      <motion.div variants={stagger} className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((c) => (
          <motion.div key={c.label} variants={fadeUp} className="card p-6 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <p className="text-xs font-medium text-gray-400">{c.label}</p>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center`}>
                <c.icon className="w-4.5 h-4.5 text-white" />
              </div>
            </div>
            <p className="text-3xl font-black text-gray-900">{c.value}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Today's Classes */}
        <motion.div variants={fadeUp} className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-gray-900">Today's Classes</h3>
            <Link to="/dashboard/batches" className="text-xs text-primary-600 font-semibold hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {upcomingClasses.map((c, i) => (
              <div key={i} className="flex items-center gap-4 p-3.5 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4.5 h-4.5 text-primary-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">{c.batch}</p>
                  <p className="text-xs text-gray-400">{c.time} · {c.students} students</p>
                </div>
                <Link to="/dashboard/attendance" className="btn-primary text-xs py-1.5 px-3">Mark</Link>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Assignments */}
        <motion.div variants={fadeUp} className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-gray-900">Recent Assignments</h3>
            <Link to="/dashboard/assignments" className="text-xs text-primary-600 font-semibold hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {[
              { title: 'Chapter 5 Exercise', batch: 'Batch A', due: 'Tomorrow', submissions: 12, total: 32 },
              { title: 'Lab Report — Acids', batch: 'Batch B', due: 'Oct 18', submissions: 20, total: 28 },
              { title: 'Algebra Problem Set', batch: 'Batch C', due: 'Oct 20', submissions: 5, total: 35 },
            ].map((a, i) => (
              <div key={i} className="p-3.5 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="flex justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-800">{a.title}</p>
                  <span className="badge-yellow">Due {a.due}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{a.batch}</span>
                  <span className="text-xs text-gray-500">{a.submissions}/{a.total} submitted</span>
                </div>
                <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-primary-500 rounded-full transition-all duration-500"
                    style={{ width: `${(a.submissions / a.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
