import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import type { WorkspaceRole } from '../../types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: WorkspaceRole;
  fallbackPath?: string;
}

export function ProtectedRoute({ 
  children, 
  requiredRole, 
  fallbackPath = '/login' 
}: ProtectedRouteProps) {
  const location = useLocation();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { currentWorkspace } = useSelector((state: RootState) => state.workspace);

  // Check if user is authenticated
  if (!isAuthenticated) {
    return <Navigate to={fallbackPath} state={{ from: location }} replace />;
  }

  // Check role-based access if workspace is loaded and role is required
  if (requiredRole && currentWorkspace) {
    const userMember = currentWorkspace.members.find(
      member => member.userId === user?.id
    );
    
    if (!userMember || !hasRequiredRole(userMember.role, requiredRole)) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <>{children}</>;
}

// Role hierarchy: owner > admin > editor > viewer
function hasRequiredRole(userRole: WorkspaceRole, requiredRole: WorkspaceRole): boolean {
  const roleHierarchy: Record<WorkspaceRole, number> = {
    owner: 4,
    admin: 3,
    editor: 2,
    viewer: 1,
  };

  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
}

export default ProtectedRoute;
