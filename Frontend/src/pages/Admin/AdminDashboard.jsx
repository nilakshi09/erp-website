import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Clock, CheckCircle, XCircle } from 'lucide-react';
import api from '../../services/api';
import Spinner, { PageLoader } from '../../components/ui/Spinner';
import toast from 'react-hot-toast';

const POLL_MS = 15000;

const fadeUp = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.06 } } };

function safeNumber(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function mapStatusToBadge(status) {
  if (status === 'pending') {
    return { label: 'Pending', className: 'bg-yellow-100 text-yellow-900 ring-yellow-500/20 border border-yellow-200' };
  }
  if (status === 'in_progress' || status === 'completed') {
    return { label: 'Approved', className: 'bg-green-100 text-green-900 ring-green-600/20 border border-green-200' };
  }
  // If your backend later adds `rejected`, this will automatically style it correctly.
  if (status === 'rejected') {
    return { label: 'Rejected', className: 'bg-red-100 text-red-900 ring-red-600/20 border border-red-200' };
  }
  return { label: String(status || 'Unknown'), className: 'bg-gray-100 text-gray-700 ring-gray-400/20 border border-gray-200' };
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(
    async (silent) => {
      if (silent) setRefreshing(true);
      else {
        setLoading(true);
        setError(null);
      }

      try {
        const [statsRes, requestsRes] = await Promise.all([
          api.get('/requests/stats'),
          api.get('/requests'),
        ]);

        setStats(statsRes.data || null);
        setRequests(requestsRes.data?.requests || []);
      } catch (err) {
        const msg = err?.response?.data?.message || err?.message || 'Failed to load dashboard';
        setError(msg);
        setStats(null);
        setRequests([]);
        if (!silent) toast.error(msg);
      } finally {
        if (silent) setRefreshing(false);
        else setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchAll(false);
    const id = window.setInterval(() => fetchAll(true), POLL_MS);
    return () => window.clearInterval(id);
  }, [fetchAll]);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') fetchAll(true);
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [fetchAll]);

  const computed = useMemo(() => {
    const total = safeNumber(stats?.total);
    const pending = safeNumber(stats?.pending);
    const approvedFromInProgress = safeNumber(stats?.in_progress);
    const approvedFromCompleted = safeNumber(stats?.completed);
    const approved = approvedFromInProgress + approvedFromCompleted;
    // If your backend doesn't track rejected yet, this will correctly show 0.
    const rejected = safeNumber(stats?.rejected);

    return { total, pending, approved, rejected };
  }, [stats]);

  const statCards = useMemo(
    () => [
      {
        title: 'Total Requests',
        value: computed.total,
        icon: ClipboardList,
        bg: 'bg-gradient-to-br from-slate-50 to-slate-100',
        fg: 'text-slate-700',
        ring: 'ring-slate-200',
      },
      {
        title: 'Pending Requests',
        value: computed.pending,
        icon: Clock,
        bg: 'bg-gradient-to-br from-yellow-50 to-yellow-100',
        fg: 'text-yellow-800',
        ring: 'ring-yellow-200',
      },
      {
        title: 'Approved Requests',
        value: computed.approved,
        icon: CheckCircle,
        bg: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
        fg: 'text-emerald-800',
        ring: 'ring-emerald-200',
      },
      {
        title: 'Rejected Requests',
        value: computed.rejected,
        icon: XCircle,
        bg: 'bg-gradient-to-br from-red-50 to-red-100',
        fg: 'text-red-800',
        ring: 'ring-red-200',
      },
    ],
    [computed]
  );

  if (loading) return <PageLoader />;

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6">
      <div className="page-header flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="section-heading">Admin Dashboard</h1>
          <p className="section-subheading">Requests overview from the ERP system</p>
        </div>

        {refreshing ? (
          <div className="inline-flex items-center gap-2 text-sm text-primary-600 font-semibold">
            <Spinner size="sm" />
            Updating…
          </div>
        ) : null}
      </div>

      {/* Stats cards */}
      <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((c) => (
          <motion.div
            key={c.title}
            variants={fadeUp}
            className="rounded-xl shadow-md bg-white border border-gray-100 p-5 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-gray-500">{c.title}</p>
                <p className={`mt-2 text-3xl font-bold tabular-nums ${c.fg}`}>{c.value}</p>
              </div>
              <div className={`w-11 h-11 rounded-xl ${c.bg} ring-1 ${c.ring} flex items-center justify-center`}>
                <c.icon className="w-5 h-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Requests table */}
      <div className="rounded-xl shadow-md bg-white border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-gray-900">Requests</h2>
            <p className="text-sm text-gray-500">All requests from latest to oldest</p>
          </div>
          {error ? (
            <div className="text-xs text-red-600 font-semibold max-w-[280px] text-right">{error}</div>
          ) : null}
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-3 text-xs uppercase tracking-wider text-gray-500 font-semibold">Title</th>
                <th className="px-5 py-3 text-xs uppercase tracking-wider text-gray-500 font-semibold">User</th>
                <th className="px-5 py-3 text-xs uppercase tracking-wider text-gray-500 font-semibold">Status</th>
                <th className="px-5 py-3 text-xs uppercase tracking-wider text-gray-500 font-semibold">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {requests.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-12 text-center text-gray-500">
                    No requests found.
                  </td>
                </tr>
              ) : (
                requests.map((r) => {
                  const badge = mapStatusToBadge(r.status);
                  const userLabel = r.clientName || r.user || '—';
                  const dateLabel = r.createdAt ? new Date(r.createdAt).toLocaleDateString() : '—';
                  return (
                    <tr key={r._id || `${r.title}-${r.createdAt}`} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 font-semibold text-gray-900 max-w-[260px] truncate" title={r.title}>
                        {r.title || '—'}
                      </td>
                      <td className="px-5 py-4 text-gray-700 max-w-[220px] truncate" title={userLabel}>
                        {userLabel}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${badge.className}`}>
                          {badge.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-gray-600 whitespace-nowrap">
                        {dateLabel}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

