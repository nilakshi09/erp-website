import { motion } from 'framer-motion';
import { CalendarCheck, BookOpen, BarChart2, DollarSign, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

export default function StudentDashboard() {
  const { user } = useAuth();

  const attendancePct = 87;
  const radialData = [{ name: 'Attendance', value: attendancePct, fill: '#6366f1' }];

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-8">
      <motion.div variants={fadeUp} className="page-header">
        <div>
          <h1 className="section-heading">My Dashboard</h1>
          <p className="section-subheading">Hey {user?.name?.split(' ')[0]}, here's your progress 🎯</p>
        </div>
      </motion.div>

      {/* Top Cards */}
      <motion.div variants={stagger} className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {[
          { label: 'Attendance', value: `${attendancePct}%`, icon: CalendarCheck, color: 'from-blue-500 to-blue-600', ok: attendancePct > 75 },
          { label: 'Pending Assignments', value: 3, icon: BookOpen, color: 'from-orange-500 to-orange-600' },
          { label: 'Upcoming Exams', value: 2, icon: BarChart2, color: 'from-purple-500 to-purple-600' },
          { label: 'Fee Status', value: 'Paid', icon: DollarSign, color: 'from-green-500 to-green-600' },
        ].map((c) => (
          <motion.div key={c.label} variants={fadeUp} className="card p-6 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <p className="text-xs font-medium text-gray-400">{c.label}</p>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center`}>
                <c.icon className="w-4.5 h-4.5 text-white" />
              </div>
            </div>
            <p className={`text-3xl font-black ${c.ok === false ? 'text-red-500' : 'text-gray-900'}`}>{c.value}</p>
            {c.ok === false && (
              <p className="flex items-center gap-1 text-xs text-red-500 mt-2">
                <AlertCircle className="w-3 h-3" /> Below 75% threshold
              </p>
            )}
          </motion.div>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Attendance Radial */}
        <motion.div variants={fadeUp} className="card p-6 flex flex-col items-center">
          <h3 className="font-bold text-gray-900 mb-6 self-start">Attendance Overview</h3>
          <div className="relative w-40 h-40">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart cx="50%" cy="50%" innerRadius="65%" outerRadius="90%" barSize={12} data={radialData} startAngle={90} endAngle={-270}>
                <RadialBar dataKey="value" fill="#6366f1" cornerRadius={10} background={{ fill: '#f3f4f6' }} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-gray-900">{attendancePct}%</span>
              <span className="text-xs text-gray-400">Present</span>
            </div>
          </div>
          <div className="mt-6 w-full grid grid-cols-3 gap-2 text-center">
            {[{ label: 'Present', val: 62, color: 'text-green-600' }, { label: 'Absent', val: 8, color: 'text-red-500' }, { label: 'Late', val: 2, color: 'text-yellow-600' }].map((s) => (
              <div key={s.label}>
                <p className={`text-xl font-bold ${s.color}`}>{s.val}</p>
                <p className="text-xs text-gray-400">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Exams */}
        <motion.div variants={fadeUp} className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-gray-900">Upcoming Exams</h3>
            <Link to="/dashboard/exams" className="text-xs text-primary-600 font-semibold hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {[
              { subject: 'Physics', date: 'Oct 22', total: 100, type: 'Unit Test' },
              { subject: 'Chemistry', date: 'Oct 25', total: 50, type: 'Practical' },
              { subject: 'Mathematics', date: 'Nov 1', total: 100, type: 'Monthly Test' },
            ].map((e, i) => (
              <div key={i} className="flex items-center gap-4 p-3.5 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <BarChart2 className="w-4.5 h-4.5 text-primary-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">{e.subject}</p>
                  <p className="text-xs text-gray-400">{e.type} · {e.total} marks</p>
                </div>
                <span className="badge-blue">{e.date}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Assignments */}
        <motion.div variants={fadeUp} className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-gray-900">My Assignments</h3>
            <Link to="/dashboard/assignments" className="text-xs text-primary-600 font-semibold hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {[
              { title: 'Chapter 5 Exercise', due: 'Tomorrow', status: 'pending' },
              { title: 'Lab Report — Acids', due: 'Oct 18', status: 'submitted' },
              { title: 'Algebra Problem Set', due: 'Oct 20', status: 'pending' },
            ].map((a, i) => (
              <div key={i} className="flex items-center justify-between p-3.5 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                <div>
                  <p className="text-sm font-medium text-gray-800">{a.title}</p>
                  <p className="text-xs text-gray-400">Due: {a.due}</p>
                </div>
                <span className={a.status === 'submitted' ? 'badge-green' : 'badge-yellow'}>
                  {a.status === 'submitted' ? '✓ Submitted' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
