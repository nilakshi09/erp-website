import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PageLoader } from '../../components/ui/Spinner';
import { fetchWithFallback } from '../../services/moduleApi';
import { demoAssignments } from '../../services/demoData';

export default function AssignmentsPage() {
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [query, setQuery] = useState('');
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const response = await fetchWithFallback('/assignments', demoAssignments);
      setAssignments(response.data);
      setIsFallback(response.isFallback);
      setLoading(false);
    };
    loadData();
  }, []);

  const filtered = useMemo(
    () => assignments.filter((a) => [a.title, a.subject, a.batch].join(' ').toLowerCase().includes(query.toLowerCase())),
    [assignments, query]
  );

  if (loading) return <PageLoader />;

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <h1 className="section-heading">Assignments</h1>
          <p className="section-subheading">Manage assignment pipeline and submission progress.</p>
        </div>
        {isFallback && <span className="badge-yellow">Demo data mode</span>}
      </div>
      <div className="card p-4 sm:p-5">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title, subject, batch..." className="search-input" />
        </div>
      </div>
      <div className="card p-2">
        <div className="table-container">
          <table className="table-base">
            <thead><tr><th>Title</th><th>Subject</th><th>Batch</th><th>Due Date</th><th>Submissions</th></tr></thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row._id}>
                  <td>{row.title}</td>
                  <td>{row.subject || '-'}</td>
                  <td>{row.batch || '-'}</td>
                  <td>{new Date(row.dueDate).toLocaleDateString()}</td>
                  <td>{row.submissions?.length || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <p className="p-8 text-center text-sm text-gray-500">No assignments found for this search.</p>}
      </div>
    </div>
  );
}
