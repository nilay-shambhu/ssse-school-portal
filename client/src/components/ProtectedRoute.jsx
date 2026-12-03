import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const session = sessionStorage.getItem('ssse_admin_session');
  if (!session) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}
