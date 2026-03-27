import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import api from '../../services/api';
import { PageLoader } from '../../components/ui/Spinner';
import toast from 'react-hot-toast';

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.05 } } };

function statusBadgeClass(status) {
  switch (status) {
    case 'in_progress':
      return 'bg-blue-100 text-blue-800 ring-blue-500/20';
    case 'completed':
      return 'bg-emerald-100 text-emerald-800 ring-emerald-500/20';
    default:
      return 'bg-amber-100 text-amber-800 ring-amber-500/20';
  }
}

function statusLabel(status) {
  if (status === 'in_progress') return 'In progress';
  if (status === 'completed') return 'Completed';
  return 'Pending';
}

export default function AdminRequests() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get('/requests');
      setRows(data.requests || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load requests');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const patchStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      await api.patch(`/requests/${id}/status`, { status });
      toast.success('Request updated');
      await load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <PageLoader />;

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6">
      <motion.div variants={fadeUp} className="page-header">
        <h1 className="section-heading">Requests</h1>
        <p className="section-subheading">Client customization orders and fulfillment status</p>
      </motion.div>

      <motion.div variants={fadeUp} className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-50/80 text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-3">Client name</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Services</th>
                <th className="px-5 py-3 text-right">Total</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Created</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-14 text-center text-gray-500">
                    No requests yet. Clients submit from the Customize ERP flow.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr
                    key={row._id}
                    className="hover:bg-gray-50/90 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-medium text-gray-900">{row.clientName || row.user || '—'}</td>
                    <td className="px-5 py-3.5 text-gray-600">{row.clientEmail || '—'}</td>
                    <td className="px-5 py-3.5 text-gray-700 max-w-[220px]">
                      <span className="line-clamp-2" title={row.servicesLabel || row.title}>
                        {row.servicesLabel || row.title || '—'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right tabular-nums font-medium text-gray-900">
                      ₹{Number(row.total || 0).toLocaleString()}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusBadgeClass(row.status)}`}
                      >
                        {statusLabel(row.status)}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-gray-600 whitespace-nowrap tabular-nums">
                      {row.createdAt ? new Date(row.createdAt).toLocaleDateString() : '—'}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="flex flex-wrap justify-end gap-2">
                        {row.status === 'pending' ? (
                          <button
                            type="button"
                            disabled={updatingId === row._id}
                            onClick={() => patchStatus(row._id, 'in_progress')}
                            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                          >
                            Mark in progress
                          </button>
                        ) : null}
                        {row.status !== 'completed' ? (
                          <button
                            type="button"
                            disabled={updatingId === row._id}
                            onClick={() => patchStatus(row._id, 'completed')}
                            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50"
                          >
                            Mark completed
                          </button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
