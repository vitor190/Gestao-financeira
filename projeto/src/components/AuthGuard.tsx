import { Navigate, useLocation } from 'react-router-dom';
import { useStore } from '../lib/store';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const user = useStore((state) => state.user);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}