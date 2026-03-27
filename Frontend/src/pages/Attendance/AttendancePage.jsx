import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PageLoader } from '../../components/ui/Spinner';
import { fetchWithFallback } from '../../services/moduleApi';
import { demoAttendance } from '../../services/demoData';

export default function AttendancePage() {
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [status, setStatus] = useState('all');
  const [query, setQuery] = useState('');
  const [items, setItems] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const response = await fetchWithFallback('/attendance', demoAttendance);
      setItems(response.data);
      setIsFallback(response.isFallback);
      setLoading(false);
    };
    loadData();
  }, []);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesQuery = [item.studentId?.userId?.name, item.batch].join(' ').toLowerCase().includes(query.toLowerCase());
      const matchesStatus = status === 'all' || item.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [items, query, status]);

  if (loading) return <PageLoader />;

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <h1 className="section-heading">Attendance</h1>
          <p className="section-subheading">Monitor presence trends across classes and batches.</p>
        </div>
        {isFallback && <span className="badge-yellow">Demo data mode</span>}
      </div>
      <div className="card p-4 sm:p-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search student or batch..." className="search-input" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="input-field sm:max-w-[160px]">
          <option value="all">All statuses</option>
          <option value="present">Present</option>
          <option value="absent">Absent</option>
          <option value="late">Late</option>
        </select>
      </div>
      <div className="card p-2">
        <div className="table-container">
          <table className="table-base">
            <thead><tr><th>Student</th><th>Batch</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row._id}>
                  <td>{row.studentId?.userId?.name || 'N/A'}</td>
                  <td>{row.batch || '-'}</td>
                  <td>
                    <span className={row.status === 'present' ? 'badge-green' : row.status === 'late' ? 'badge-yellow' : 'badge-red'}>
                      {row.status}
                    </span>
                  </td>
                  <td>{new Date(row.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <p className="p-8 text-center text-sm text-gray-500">No attendance records matched your filters.</p>}
      </div>
    </div>
  );
}
