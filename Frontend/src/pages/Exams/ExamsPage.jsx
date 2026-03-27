import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PageLoader } from '../../components/ui/Spinner';
import { fetchWithFallback } from '../../services/moduleApi';
import { demoExams } from '../../services/demoData';

export default function ExamsPage() {
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [query, setQuery] = useState('');
  const [exams, setExams] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const response = await fetchWithFallback('/exams', demoExams);
      setExams(response.data);
      setIsFallback(response.isFallback);
      setLoading(false);
    };
    loadData();
  }, []);

  const filtered = useMemo(
    () => exams.filter((e) => [e.title, e.subject, e.batch].join(' ').toLowerCase().includes(query.toLowerCase())),
    [exams, query]
  );

  if (loading) return <PageLoader />;

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <h1 className="section-heading">Exams & Performance</h1>
          <p className="section-subheading">Track exam schedules and performance outcomes.</p>
        </div>
        {isFallback && <span className="badge-yellow">Demo data mode</span>}
      </div>
      <div className="card p-4 sm:p-5">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search exam, subject, batch..." className="search-input" />
        </div>
      </div>
      <div className="card p-2">
        <div className="table-container">
          <table className="table-base">
            <thead><tr><th>Exam</th><th>Subject</th><th>Batch</th><th>Total Marks</th><th>Result Entries</th></tr></thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row._id}>
                  <td>{row.title}</td>
                  <td>{row.subject || '-'}</td>
                  <td>{row.batch || '-'}</td>
                  <td>{row.totalMarks || '-'}</td>
                  <td>{row.results?.length || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <p className="p-8 text-center text-sm text-gray-500">No exams found for this search.</p>}
      </div>
    </div>
  );
}
