import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'lead' | 'profissional_ti' | 'franqueado' | 'admin';
  allowedRoles?: Array<'lead' | 'profissional_ti' | 'franqueado' | 'admin'>;
}

export const ProtectedRoute = ({ children, requiredRole, allowedRoles }: ProtectedRouteProps) => {
  const { user, loading, hasRole, isAdmin } = useAuth();
  const location = useLocation();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (!loading) {
      setIsChecking(false);
    }
  }, [loading]);

  if (isChecking || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Not logged in → bounce to home with a flag so the AuthModal opens
  // automatically and the user knows the action was login-gated.
  if (!user) {
    const search = `?auth=login&from=${encodeURIComponent(location.pathname + location.search)}`;
    return <Navigate to={`/${search}`} state={{ from: location }} replace />;
  }

  // Admin has access to everything
  if (isAdmin) {
    return <>{children}</>;
  }

  // Check specific role requirement
  if (requiredRole && !hasRole(requiredRole)) {
    return <Navigate to="/dashboard" replace />;
  }

  // Check if user has any of the allowed roles
  if (allowedRoles && allowedRoles.length > 0) {
    const hasAnyRole = allowedRoles.some(role => hasRole(role));
    if (!hasAnyRole) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return <>{children}</>;
};
