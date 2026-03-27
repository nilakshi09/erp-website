import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Users,
  GraduationCap,
  Layers3,
  Wallet,
  FileSpreadsheet,
  BarChart2,
  ClipboardCheck,
  TrendingUp,
  BookOpen,
  Bell,
  CircleCheckBig,
  MonitorPlay,
  ArrowRight,
  Clock3,
  Database,
  ShieldCheck,
  LineChart,
} from 'lucide-react';

const IMAGE_DASHBOARD_UI = 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200';
const IMAGE_ANALYTICS_SCREEN = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200';
const IMAGE_TEAM_MANAGEMENT = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200';
const IMAGE_TECHNOLOGY_SYSTEM = 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200';
const FALLBACK_IMG = 'https://via.placeholder.com/600x400';

const COACHING_MODULES = [
  {
    id: 'coaching-student-management',
    title: 'Student Management',
    desc: 'Manage student records, profiles, and enrollments.',
    icon: Users,
    label: 'STUDENT MANAGEMENT',
    body: 'Centralise all student data—profiles, enrollments, contact details, and academic history—in one clean workspace.',
    points: ['Student Profiles', 'Enrollment Tracking', 'Academic History', 'Contact Management'],
    image: IMAGE_DASHBOARD_UI,
  },
  {
    id: 'coaching-faculty-management',
    title: 'Faculty Management',
    desc: 'Manage teachers, roles, and assignments.',
    icon: GraduationCap,
    label: 'FACULTY MANAGEMENT',
    body: 'Organise faculty roles, subject assignments, and schedules with full visibility across your institute.',
    points: ['Faculty Profiles', 'Role Assignment', 'Subject Mapping', 'Schedule Management'],
    image: IMAGE_TEAM_MANAGEMENT,
  },
  {
    id: 'coaching-courses-batches',
    title: 'Courses & Batches',
    desc: 'Create and manage batches and courses.',
    icon: Layers3,
    label: 'COURSES & BATCHES',
    body: 'Organize multiple batches with clear schedules, enrollment tracking, and structured progress visibility.',
    points: ['Manage Batches', 'Assign Students', 'Schedule Classes', 'Track Progress'],
    image: IMAGE_DASHBOARD_UI,
  },
  {
    id: 'coaching-fee-management',
    title: 'Fee Management',
    desc: 'Track fees, payments, and dues.',
    icon: Wallet,
    label: 'FEE MANAGEMENT',
    body: 'Track collections and pending dues with reminder workflows and clean payment records.',
    points: ['Track Fees', 'Payment Reminders', 'Pending Reports', 'Online Payments'],
    image: IMAGE_TEAM_MANAGEMENT,
  },
  {
    id: 'coaching-fee-reports',
    title: 'Fee Reports',
    desc: 'Generate financial and fee reports.',
    icon: FileSpreadsheet,
    label: 'FEE REPORTS',
    body: 'Generate detailed financial summaries, collection reports, and outstanding dues at a glance.',
    points: ['Collection Reports', 'Outstanding Dues', 'Monthly Summaries', 'Export Data'],
    image: IMAGE_ANALYTICS_SCREEN,
  },
  {
    id: 'coaching-student-reports',
    title: 'Student Reports',
    desc: 'View performance and progress reports.',
    icon: BarChart2,
    label: 'STUDENT REPORTS',
    body: 'Turn raw academic data into clear, actionable insights that help teachers and admins make better decisions.',
    points: ['Progress Reports', 'Weak Area Detection', 'Batch Comparison', 'Attendance Correlation'],
    image: IMAGE_ANALYTICS_SCREEN,
  },
  {
    id: 'coaching-tests',
    title: 'Tests',
    desc: 'Create and manage test series.',
    icon: ClipboardCheck,
    label: 'TESTS',
    body: 'Deliver structured test series and mock exams with faster result workflows and ranking clarity.',
    points: ['Create Mock Tests', 'Auto Evaluation', 'Rank Generation', 'Scheduled Tests'],
    image: IMAGE_ANALYTICS_SCREEN,
  },
  {
    id: 'coaching-results',
    title: 'Results',
    desc: 'Analyze and publish results.',
    icon: TrendingUp,
    label: 'RESULTS',
    body: 'Monitor student progress deeply through marks trends and weak-area analysis for better outcomes.',
    points: ['Publish Results', 'Marks Tracking', 'Performance Analytics', 'Weak Area Analysis'],
    image: IMAGE_ANALYTICS_SCREEN,
  },
  {
    id: 'coaching-study-materials',
    title: 'Study Materials',
    desc: 'Upload and share learning resources.',
    icon: BookOpen,
    label: 'STUDY MATERIALS',
    body: 'Simplify resource distribution—upload notes, videos, and PDFs for students to access anytime.',
    points: ['Upload Resources', 'Categorise by Subject', 'Student Access', 'Version Control'],
    image: IMAGE_TECHNOLOGY_SYSTEM,
  },
  {
    id: 'coaching-notifications',
    title: 'Notifications',
    desc: 'Send alerts and updates to students.',
    icon: Bell,
    label: 'NOTIFICATIONS',
    body: 'Keep students and faculty informed with targeted alerts, announcements, and reminders.',
    points: ['Push Alerts', 'Batch Announcements', 'Scheduled Reminders', 'Read Receipts'],
    image: IMAGE_DASHBOARD_UI,
  },
];

// Derived views — single source of truth
const featureItems = COACHING_MODULES.map(({ id, title, desc, icon }) => ({ title, desc, icon, scrollId: id }));
const moduleItems  = COACHING_MODULES.map(({ id, title, label, body, points, icon, image }) => ({ id, title, label, body, points, icon, image }));


const dashboardPreviewItems = [
  { title: 'Batch Planner', image: IMAGE_DASHBOARD_UI },
  { title: 'Mock Test Board', image: IMAGE_ANALYTICS_SCREEN },
  { title: 'Performance Hub', image: IMAGE_TEAM_MANAGEMENT },
];

function SectionWrapper({ title, subtitle, children }) {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="max-w-3xl mb-12">
            {title && <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900">{title}</h2>}
            {subtitle && <p className="mt-3 text-lg text-slate-600 leading-relaxed">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, title, desc, index, scrollId, onBeforeScroll }) {
  const handleClick = () => {
    if (!scrollId) return;
    onBeforeScroll?.();
    setTimeout(() => {
      const el = document.getElementById(scrollId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ scale: 1.05, y: -2 }}
      onClick={handleClick}
      className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 transition-all cursor-pointer"
    >
      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white grid place-items-center">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{desc}</p>
    </motion.article>
  );
}

function ModuleBlock({ id, title, label, body, points, reverse, icon: Icon, image }) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-2xl shadow-md p-6 md:p-8 scroll-mt-24"
    >
      <div className="grid md:grid-cols-2 gap-6 items-center">
        <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.2 }} className={reverse ? 'md:order-2' : ''}>
          <div className="rounded-xl overflow-hidden shadow-md border border-slate-100 relative">
            <img
              src={image}
              alt={title}
              className="w-full h-[150px] object-cover transition-transform duration-300 hover:scale-105"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMG;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-black/5 to-transparent pointer-events-none" />
            <div className="absolute inset-0 grid place-items-center">
              <Icon className="w-10 h-10 text-white/90" />
            </div>
          </div>
        </motion.div>
        <div className={reverse ? 'md:order-1' : ''}>
          <span className="inline-flex text-xs font-semibold tracking-wide text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
            {label}
          </span>
          <h3 className="text-xl font-semibold text-slate-900 mt-3">{title}</h3>
          <p className="mt-2 text-sm text-slate-600 max-w-md">{body}</p>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm text-slate-700">
                <CircleCheckBig className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function CoachingERP() {
  const [showAll, setShowAll] = useState(false);
  const [showAllDetails, setShowAllDetails] = useState(false);
  const visibleFeatures = showAll ? featureItems : featureItems.slice(0, 3);
  const visibleDetails  = showAllDetails ? moduleItems : moduleItems.slice(0, 2);
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 text-slate-900 font-semibold">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white grid place-items-center">
              <MonitorPlay className="w-4 h-4" />
            </span>
            NextGen ERP Solutions
          </Link>
          <Link to="/register" className="btn-primary text-sm">Book Demo</Link>
        </div>
      </header>

      <SectionWrapper>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
              Coaching ERP Platform
            </p>
            <h1 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
              Complete Coaching ERP Solution
            </h1>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              Manage batches, assignments, tests, performance, and fees from one clean platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn-primary">
                Book Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/customize?type=coaching"
                state={{ type: 'coaching' }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-indigo-600 text-indigo-600 font-semibold text-sm hover:bg-indigo-50 transition-colors"
              >
                Customize Coaching ERP <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="rounded-xl shadow-xl border border-slate-100 overflow-hidden"
          >
            <img
              src={IMAGE_TECHNOLOGY_SYSTEM}
              alt="Coaching ERP dashboard analytics"
              className="w-full h-full object-cover rounded-xl shadow-md transition-transform duration-300 hover:scale-105 min-h-[300px]"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMG;
              }}
            />
          </motion.div>
        </div>
      </SectionWrapper>

      <SectionWrapper title="Coaching ERP Features" subtitle="Purpose-built for coaching institutes with high-volume academic and performance workflows.">
        <>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleFeatures.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                {...feature}
                index={index}
                onBeforeScroll={() => setShowAllDetails(true)}
              />
            ))}
          </div>
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 border-indigo-600 text-indigo-600 font-semibold text-sm hover:bg-indigo-50 transition-colors"
            >
              {showAll ? 'Show Less' : 'See All'}
            </button>
          </div>
        </>
      </SectionWrapper>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-3xl font-black tracking-tight text-slate-900">Detailed Modules</h2>
            <p className="mt-2 text-slate-600">Compact and clean modules optimized for coaching institute operations.</p>
          </div>
          <>
            <div className="space-y-8">
              {visibleDetails.map((module, idx) => (
                <ModuleBlock key={module.title} {...module} reverse={idx % 2 === 1} />
              ))}
            </div>
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAllDetails((s) => !s)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 border-indigo-600 text-indigo-600 font-semibold text-sm hover:bg-indigo-50 transition-colors"
              >
                {showAllDetails ? 'Show Less' : 'See All'}
              </button>
            </div>
          </>
        </div>
      </section>


      <SectionWrapper title="Simple & Powerful Dashboard" subtitle="Track coaching operations and outcomes with quick, visual clarity.">
        <div className="grid md:grid-cols-3 gap-6">
          {dashboardPreviewItems.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl shadow-lg border border-slate-100 overflow-hidden bg-white"
            >
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[16/10] w-full object-cover rounded-xl shadow-md transition-transform duration-300 hover:scale-105"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMG;
                }}
              />
              <div className="p-4">
                <p className="font-semibold text-slate-900">{item.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper title="Why Coaching Institutes Choose It">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { title: 'Saves Time', icon: Clock3, text: 'Reduces repetitive admin effort across teams.' },
            { title: 'Batch Clarity', icon: Users, text: 'Improves control over schedules and enrollments.' },
            { title: 'Improves Accuracy', icon: ShieldCheck, text: 'Keeps tests and records consistently reliable.' },
            { title: 'Centralized Data', icon: Database, text: 'All academic and fee data in one place.' },
          ].map((benefit) => (
            <div key={benefit.title} className="bg-white rounded-2xl shadow-md border border-slate-100 p-5">
              <benefit.icon className="w-5 h-5 text-blue-600" />
              <h4 className="mt-3 font-bold text-slate-900">{benefit.title}</h4>
              <p className="mt-1 text-sm text-slate-600">{benefit.text}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="rounded-2xl border border-slate-100 bg-white shadow-md p-10 text-center">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900">Scale Your Coaching Institute Smarter</h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
            Deliver better student outcomes with cleaner operations, faster insights, and stronger control.
          </p>
          <div className="mt-7">
            <Link to="/register" className="btn-primary">Get Started</Link>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
