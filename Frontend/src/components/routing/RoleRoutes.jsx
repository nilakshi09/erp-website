import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { PageLoader } from '../ui/Spinner';

/** Logged-in admins are sent to the admin app; everyone else sees normal marketing/client UI. */
export function ClientRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <PageLoader />;
  if (user?.role === 'admin') return <Navigate to="/admin" replace />;
  return children;
}

/** Admin-only shell: must be logged in with role admin. */
export function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <PageLoader />;
  if (!user) return <Navigate to="/login" replace state={{ from: 'admin' }} />;
  if (user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

export function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <PageLoader />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
