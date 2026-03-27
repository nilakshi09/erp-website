import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PageLoader } from '../../components/ui/Spinner';
import { fetchWithFallback } from '../../services/moduleApi';
import { demoStudents } from '../../services/demoData';

export default function StudentsPage() {
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [query, setQuery] = useState('');
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const loadStudents = async () => {
      const response = await fetchWithFallback('/students', demoStudents);
      setStudents(response.data);
      setIsFallback(response.isFallback);
      setLoading(false);
    };
    loadStudents();
  }, []);

  const filtered = useMemo(
    () => students.filter((s) => [s.userId?.name, s.studentId, s.batch].join(' ').toLowerCase().includes(query.toLowerCase())),
    [query, students]
  );

  if (loading) return <PageLoader />;

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <h1 className="section-heading">Student Management</h1>
          <p className="section-subheading">Track student lifecycle and profile details.</p>
        </div>
        {isFallback && <span className="badge-yellow">Demo data mode</span>}
      </div>

      <div className="card p-4 sm:p-5">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, id, batch..." className="search-input" />
        </div>
      </div>

      <div className="card p-2">
        <div className="table-container">
          <table className="table-base">
            <thead>
              <tr>
                <th>Name</th><th>Student ID</th><th>Email</th><th>Class</th><th>Batch</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((student) => (
                <tr key={student._id}>
                  <td>{student.userId?.name || 'N/A'}</td>
                  <td>{student.studentId || '-'}</td>
                  <td>{student.userId?.email || '-'}</td>
                  <td>{[student.class, student.section].filter(Boolean).join('-') || '-'}</td>
                  <td>{student.batch || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <p className="p-8 text-center text-sm text-gray-500">No students found for your search.</p>}
      </div>
    </div>
  );
}
