import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute2 = () => {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-8 text-center">Cargando...</div>;

  if (!user) return <Navigate to="/login" replace />;

  return <Outlet />;
};
