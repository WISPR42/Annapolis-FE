/**
 * Role-Based Access Control (RBAC) utilities and components
 * for the Annapolis Municipal Digital Experience Platform.
 */
import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '@/core/store/hooks';
import { selectIsAuthenticated, selectUserRole } from '@/core/auth/authSlice';
import type { UserRole } from '@/core/models';

/**
 * Mapping of role keys to human-readable display names.
 */
export const ROLES: Record<UserRole, string> = {
  citizen: 'Citizen',
  business_owner: 'Business Owner',
  contractor: 'Contractor',
  city_staff: 'City Staff',
  department_supervisor: 'Department Supervisor',
  finance_officer: 'Finance Officer',
  procurement_officer: 'Procurement Officer',
  inspector: 'Inspector',
  system_admin: 'System Administrator',
} as const;

/**
 * Checks whether a user role is included in the list of required roles.
 */
export function hasPermission(userRole: string, requiredRoles: string[]): boolean {
  return requiredRoles.includes(userRole);
}

/**
 * AccessDenied fallback component displayed when a user lacks the required role.
 */
function AccessDenied() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>403 — Access Denied</h1>
      <p>You do not have permission to view this page.</p>
    </div>
  );
}

/**
 * ProtectedRoute component for React Router v6.
 *
 * - Redirects unauthenticated users to /login.
 * - Shows AccessDenied if the user's role is not in `allowedRoles`.
 * - Renders child routes via <Outlet /> when authorized.
 *
 * @example
 * <Route element={<ProtectedRoute allowedRoles={['system_admin', 'city_staff']} />}>
 *   <Route path="admin" element={<AdminDashboard />} />
 * </Route>
 */
export interface ProtectedRouteProps {
  allowedRoles?: string[];
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const userRole = useAppSelector(selectUserRole);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && allowedRoles.length > 0 && userRole && !hasPermission(userRole, allowedRoles)) {
    return <AccessDenied />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
