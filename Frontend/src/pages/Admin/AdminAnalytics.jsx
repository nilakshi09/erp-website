import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, CheckCircle, IndianRupee, RefreshCw } from 'lucide-react';
import api from '../../services/api';
import { PageLoader } from '../../components/ui/Spinner';
import toast from 'react-hot-toast';

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

export default function AdminAnalytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (silent) => {
    if (silent) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await api.get('/requests/analytics');
      setData(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load analytics');
      setData(null);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load(false);
  }, [load]);

  if (loading && !data) return <PageLoader />;

  if (!data) {
    return (
      <div className="card p-8 text-center">
        <p className="text-gray-600 mb-4">Could not load analytics.</p>
        <button type="button" className="btn-primary" onClick={() => load(false)}>
          Retry
        </button>
      </div>
    );
  }

  const cards = [
    {
      label: 'Total requests',
      value: data.totalRequests,
      icon: ClipboardList,
      color: 'from-slate-600 to-slate-800',
    },
    {
      label: 'Completed requests',
      value: data.completedRequests,
      icon: CheckCircle,
      color: 'from-emerald-500 to-teal-600',
    },
    {
      label: 'Revenue (completed)',
      value: `₹${Number(data.revenue || 0).toLocaleString()}`,
      icon: IndianRupee,
      color: 'from-violet-500 to-purple-600',
    },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6">
      <motion.div variants={fadeUp} className="page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="section-heading">Analytics</h1>
          <p className="section-subheading">Request volume and revenue from completed work</p>
        </div>
        <div className="flex items-center gap-2">
          {refreshing ? (
            <RefreshCw className="w-4 h-4 animate-spin text-primary-600" />
          ) : null}
          <button
            type="button"
            onClick={() => load(true)}
            className="text-sm font-semibold text-primary-600 hover:text-primary-700"
          >
            Refresh
          </button>
        </div>
      </motion.div>

      <motion.div variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((c) => (
          <motion.div
            key={c.label}
            variants={fadeUp}
            className="card p-6 hover:shadow-card-hover transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-gray-400 mb-1">{c.label}</p>
                <p className="text-2xl font-black text-gray-900 tabular-nums">{c.value}</p>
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
    </motion.div>
  );
}
