import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminRoute, RequireAuth } from './components/routing/RoleRoutes';
import LandingPage from './pages/Landing/LandingPage';
import SchoolERPPage from './pages/Solutions/SchoolERPPage';
import CoachingERPPage from './pages/Solutions/CoachingERPPage';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import CustomizeERP from './pages/CustomizeERP';
import DashboardLayout from './components/layout/DashboardLayout';
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminRequests from './pages/Admin/AdminRequests';
import AdminClients from './pages/Admin/AdminClients';
import AdminAnalytics from './pages/Admin/AdminAnalytics';
import TeacherDashboard from './pages/Dashboard/TeacherDashboard';
import StudentDashboard from './pages/Dashboard/StudentDashboard';
import StudentsPage from './pages/Students/StudentsPage';
import AttendancePage from './pages/Attendance/AttendancePage';
import FeesPage from './pages/Fees/FeesPage';
import AssignmentsPage from './pages/Assignments/AssignmentsPage';
import BatchesPage from './pages/Batches/BatchesPage';
import ExamsPage from './pages/Exams/ExamsPage';
import { useAuth } from './context/AuthContext';
import { PageLoader } from './components/ui/Spinner';

function RoleGate({ roles, children }) {
  const { user } = useAuth();
  if (!roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

function CustomizeRoute() {
  const { user, loading } = useAuth();
  const token = localStorage.getItem('token');
  if (loading) return <PageLoader />;
  if (!token || !user) return <Navigate to="/login" replace />;
  if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
  return <CustomizeERP />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/school-erp" element={<SchoolERPPage />} />
      <Route path="/coaching-erp" element={<CoachingERPPage />} />
      <Route path="/customize" element={<CustomizeRoute />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="requests" element={<AdminRequests />} />
        <Route path="clients" element={<AdminClients />} />
        <Route path="analytics" element={<AdminAnalytics />} />
      </Route>

      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }
      >
        <Route path="admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="teacher" element={<RoleGate roles={['teacher']}><TeacherDashboard /></RoleGate>} />
        <Route path="student" element={<RoleGate roles={['student']}><StudentDashboard /></RoleGate>} />
        <Route path="students" element={<RoleGate roles={['admin', 'teacher']}><StudentsPage /></RoleGate>} />
        <Route
          path="attendance"
          element={<RoleGate roles={['admin', 'teacher', 'student']}><AttendancePage /></RoleGate>}
        />
        <Route path="fees" element={<RoleGate roles={['admin']}><FeesPage /></RoleGate>} />
        <Route
          path="assignments"
          element={<RoleGate roles={['admin', 'teacher', 'student']}><AssignmentsPage /></RoleGate>}
        />
        <Route path="batches" element={<RoleGate roles={['admin', 'teacher']}><BatchesPage /></RoleGate>} />
        <Route path="exams" element={<RoleGate roles={['admin', 'teacher', 'student']}><ExamsPage /></RoleGate>} />
        <Route index element={<Navigate to="/" replace />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
