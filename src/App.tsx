import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAppSelector } from "./store/hooks";
import { useAuth } from "./hooks/useAuth";
import LandingPage from "./pages/auth/LandingPage";
import AuthLayout from "./layouts/auth";
import NotFound from "./pages/auth/NotFound";
import AdminLayout from "./layouts/admin";
import routes from "../routes";
import type { UserRole } from "../links";

const App = () => {
  const  { isAuthenticated } = useAppSelector((state) => state.auth);
  const { user } = useAuth();
  useAuth();

  const mapBackendRoleToUserRole = (backendRole: string | null): UserRole => {
    if (!backendRole) {
      return 'ICPAU Admin';
    }
    
    switch (backendRole) {
      case 'Practicing Accountant':
        return 'Practicing Accountant';
      case 'ICPAU Admin':
        return 'ICPAU Admin';
      case 'Reviewer':
        return 'Reviewer';
      case 'Preparer':
        return 'Preparer';
      case 'Engagement Partner':
        return 'Engagement Partner';
      case 'QAR ICPAU':
        return 'QAR ICPAU';
      default:
        return 'Practicing Accountant';
    }
  };

  // Get current user role 
  const currentUserRole: UserRole = user ? mapBackendRoleToUserRole(user.role) : 'ICPAU Admin';

  // Filter routes based on user role
  const userRoutes = routes.filter(route => route.roles.includes(currentUserRole));

  // Authentication bypass for development - set to true to enable bypass
  //const BYPASS_AUTH = false; // Authentication enabled

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route 
          path="/" 
          element={
            isAuthenticated ? <Navigate to="/admin/dashboard" replace /> : <LandingPage />
          } 
        />
          
        <Route 
          path="/auth/*" 
          element={
            isAuthenticated ? <Navigate to="/admin/dashboard" replace /> : <AuthLayout />
          } 
        />
      
        {/* Admin routes with nested routing */}
        <Route 
          path="/admin" 
          element={
            isAuthenticated ? <AdminLayout /> : <Navigate to="/auth/login" replace />
          }
        >
          {/* Generate nested routes from routes configuration filtered by user role */}
          {userRoutes.map((route, index) => (
            <Route
              key={index}
              path={route.path.startsWith('/') ? route.path.substring(1) : route.path}
              element={<route.component />}
            />
          ))}
          
          {/* Default redirect to dashboard */}
          <Route index element={<Navigate to="dashboard" replace />} />
        </Route>
        
        {/* Catch all - 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
