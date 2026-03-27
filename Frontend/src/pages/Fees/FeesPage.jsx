import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PageLoader } from '../../components/ui/Spinner';
import { fetchWithFallback } from '../../services/moduleApi';
import { demoFees } from '../../services/demoData';

export default function FeesPage() {
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [fees, setFees] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const response = await fetchWithFallback('/fees', demoFees);
      setFees(response.data);
      setIsFallback(response.isFallback);
      setLoading(false);
    };
    loadData();
  }, []);

  const filtered = useMemo(() => {
    return fees.filter((fee) => {
      const matchesQuery = [fee.studentId?.userId?.name, fee.feeType].join(' ').toLowerCase().includes(query.toLowerCase());
      const matchesStatus = status === 'all' || fee.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [fees, query, status]);

  if (loading) return <PageLoader />;

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <h1 className="section-heading">Fee Management</h1>
          <p className="section-subheading">Track paid, pending, and overdue collections.</p>
        </div>
        {isFallback && <span className="badge-yellow">Demo data mode</span>}
      </div>
      <div className="card p-4 sm:p-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search student or fee type..." className="search-input" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="input-field sm:max-w-[160px]">
          <option value="all">All status</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>
      <div className="card p-2">
        <div className="table-container">
          <table className="table-base">
            <thead><tr><th>Student</th><th>Fee Type</th><th>Amount</th><th>Status</th><th>Due Date</th></tr></thead>
            <tbody>
              {filtered.map((fee) => (
                <tr key={fee._id}>
                  <td>{fee.studentId?.userId?.name || 'N/A'}</td>
                  <td>{fee.feeType || '-'}</td>
                  <td>{`INR ${Number(fee.amount || 0).toLocaleString()}`}</td>
                  <td>
                    <span className={fee.status === 'paid' ? 'badge-green' : fee.status === 'pending' ? 'badge-yellow' : 'badge-red'}>
                      {fee.status}
                    </span>
                  </td>
                  <td>{new Date(fee.dueDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <p className="p-8 text-center text-sm text-gray-500">No fee records matched your filters.</p>}
      </div>
    </div>
  );
}
