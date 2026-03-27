import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  Clock,
  Loader2,
  CheckCircle,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';
import api from '../../services/api';
import { PageLoader } from '../../components/ui/Spinner';
import toast from 'react-hot-toast';

const POLL_MS = 15000;

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

function normalizeStats(raw) {
  return {
    total: Number(raw?.total) || 0,
    pending: Number(raw?.pending) || 0,
    in_progress: Number(raw?.in_progress) || 0,
    completed: Number(raw?.completed) || 0,
  };
}

export default function AdminHome() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async (silent) => {
    if (silent) setRefreshing(true);
    else {
      setLoading(true);
      setError(null);
    }
    try {
      const { data } = await api.get('/requests/stats');
      setStats(normalizeStats(data));
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load');
      if (!silent) toast.error('Could not load dashboard stats');
      setStats(null);
    } finally {
      if (!silent) setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load(false);
    const t = window.setInterval(() => load(true), POLL_MS);
    return () => window.clearInterval(t);
  }, [load]);

  useEffect(() => {
    const onVis = () => document.visibilityState === 'visible' && load(true);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [load]);

  if (loading && !stats) return <PageLoader />;

  if (error && !stats) {
    return (
      <div className="card p-8 max-w-md mx-auto text-center space-y-3">
        <p className="font-semibold text-gray-800">{error}</p>
        <button type="button" className="btn-primary mx-auto" onClick={() => load(false)}>
          Retry
        </button>
      </div>
    );
  }

  const cards = [
    { label: 'Total requests', value: stats.total, icon: ClipboardList, color: 'from-slate-600 to-slate-800' },
    { label: 'Pending', value: stats.pending, icon: Clock, color: 'from-amber-500 to-orange-600' },
    { label: 'In progress', value: stats.in_progress, icon: Loader2, color: 'from-blue-500 to-indigo-600' },
    { label: 'Completed', value: stats.completed, icon: CheckCircle, color: 'from-emerald-500 to-teal-600' },
  ];

  const quickLinks = [
    { to: '/admin/requests', label: 'Manage requests', desc: 'Update status and review service packages' },
    { to: '/admin/clients', label: 'View clients', desc: 'All accounts with the client role' },
    { to: '/admin/analytics', label: 'Analytics', desc: 'Volume, completion rate, and revenue' },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-8">
      <motion.div variants={fadeUp} className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="section-heading">Dashboard</h1>
          <p className="section-subheading">Overview of incoming ERP customization work</p>
        </div>
        {refreshing ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary-600">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            Updating…
          </span>
        ) : null}
      </motion.div>

      <motion.div variants={stagger} className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((c) => (
          <motion.div
            key={c.label}
            variants={fadeUp}
            className="card p-6 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-gray-400 mb-1">{c.label}</p>
                <p className="text-3xl font-black text-gray-900 tabular-nums">{c.value}</p>
              </div>
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${c.color} flex items-center justify-center flex-shrink-0`}
              >
                <c.icon className="w-5 h-5 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={fadeUp} className="grid md:grid-cols-3 gap-4">
        {quickLinks.map((q) => (
          <Link
            key={q.to}
            to={q.to}
            className="card p-5 group hover:shadow-card-hover transition-all duration-200 flex flex-col gap-2 border border-transparent hover:border-primary-100"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-gray-900">{q.label}</h3>
              <ArrowRight className="w-4 h-4 text-primary-500 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="text-sm text-gray-500">{q.desc}</p>
          </Link>
        ))}
      </motion.div>
    </motion.div>
  );
}
