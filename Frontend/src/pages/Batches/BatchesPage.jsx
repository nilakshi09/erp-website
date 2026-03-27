import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PageLoader } from '../../components/ui/Spinner';
import { fetchWithFallback } from '../../services/moduleApi';
import { demoBatches } from '../../services/demoData';

export default function BatchesPage() {
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [query, setQuery] = useState('');
  const [batches, setBatches] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const response = await fetchWithFallback('/batches', demoBatches);
      setBatches(response.data);
      setIsFallback(response.isFallback);
      setLoading(false);
    };
    loadData();
  }, []);

  const filtered = useMemo(
    () => batches.filter((b) => [b.name, b.subject, b.teacher?.name].join(' ').toLowerCase().includes(query.toLowerCase())),
    [batches, query]
  );

  if (loading) return <PageLoader />;

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <h1 className="section-heading">Batch / Class System</h1>
          <p className="section-subheading">Organize learning groups and teacher allocation.</p>
        </div>
        {isFallback && <span className="badge-yellow">Demo data mode</span>}
      </div>
      <div className="card p-4 sm:p-5">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search batch, subject, teacher..." className="search-input" />
        </div>
      </div>
      <div className="card p-2">
        <div className="table-container">
          <table className="table-base">
            <thead><tr><th>Batch</th><th>Subject</th><th>Teacher</th><th>Students</th></tr></thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row._id}>
                  <td>{row.name}</td>
                  <td>{row.subject || '-'}</td>
                  <td>{row.teacher?.name || '-'}</td>
                  <td>{row.students?.length || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <p className="p-8 text-center text-sm text-gray-500">No batches found for this search.</p>}
      </div>
    </div>
  );
}
