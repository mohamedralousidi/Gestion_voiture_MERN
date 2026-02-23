import { Navigate } from 'react-router-dom';

export default function PrivateRoute({ user, allowedRole, children }) {
  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to="/" />;
  }

  return children;
}
