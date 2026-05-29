export {
  default as authReducer,
  setCredentials,
  logout,
  setLoading,
  setError,
  selectCurrentUser,
  selectIsAuthenticated,
  selectUserRole,
} from './authSlice';
export type { User, AuthState } from './authSlice';
