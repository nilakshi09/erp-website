import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import api from '../../services/api';
import { PageLoader } from '../../components/ui/Spinner';
import toast from 'react-hot-toast';

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } };

export default function AdminClients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get('/auth/clients');
      setClients(data.clients || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load clients');
      setClients([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <PageLoader />;

  return (
    <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-6">
      <div className="page-header">
        <h1 className="section-heading">Clients</h1>
        <p className="section-subheading">Users registered with the client role</p>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-50/80 text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {clients.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-5 py-14 text-center text-gray-500">
                    No client accounts yet.
                  </td>
                </tr>
              ) : (
                clients.map((c) => (
                  <tr key={c._id} className="hover:bg-gray-50/90 transition-colors">
                    <td className="px-5 py-3.5 font-medium text-gray-900">{c.name}</td>
                    <td className="px-5 py-3.5 text-gray-600">{c.email}</td>
                    <td className="px-5 py-3.5 text-gray-600 tabular-nums whitespace-nowrap">
                      {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '—'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
