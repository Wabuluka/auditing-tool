import { useState, useRef, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  Menu, 
  Bell, 
  User,
  LogOut
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import Sidebar from '../components/Sidebar';
import routes from '../../routes';
import type { UserRole } from '../../links';
import { useAuth } from '../hooks/useAuth';
import { Toaster } from '../components/ui/sonner';
import { useAppDispatch } from '../store/hooks';
import { logoutUser } from '../store/slices/authSlice';

const AdminLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAuth();

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  
  // Map backend role to frontend UserRole type
  const mapBackendRoleToUserRole = (backendRole: string | null): UserRole => {
  //  SMP Admin' | 'ICPAU Admin' | 'Reviewer' | 'Engagement Partner' | 'QAR ICPAU' | 'Preparer' place all roles here into the switch statement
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
        return 'ICPAU Admin'; // Default fallback for unknown roles
    }
  };
  
  // Get current user role, fallback to 'Preparer' for development testing
  const currentUserRole: UserRole = user ? mapBackendRoleToUserRole(user.role) : 'ICPAU Admin';
  const formattedUserRoleLabel = currentUserRole.replace(/_/g, ' ');
  
  const isActiveLink = (path: string) => {
    return location.pathname === `/admin${path}`;
  };

  const handleCloseMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const handleProfileClick = () => {
    setIsUserMenuOpen(false);
    navigate('/admin/my-profile-settings');
  };

  const handleLogoutClick = () => {
    setIsUserMenuOpen(false);
    setShowLogoutConfirm(true);
  };

  const handleConfirmLogout = async () => {
    setShowLogoutConfirm(false);
    try {
      await dispatch(logoutUser()).unwrap();
      navigate('/auth/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleCancelLogout = () => {
    setShowLogoutConfirm(false);
  };

  const getCurrentPageName = () => {
    // Find the route that matches both the current path and the user's role
    const currentLink = routes.find(link => 
      isActiveLink(link.path) && link.roles.includes(currentUserRole)
    );
    return currentLink?.name || '';
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Toaster 
        position="top-right" 
        richColors
        closeButton
        duration={4000}
      />
      {/* Desktop Sidebar */}
      <div className="hidden md:flex">
        <Sidebar 
          isCollapsed={isCollapsed}
          onToggleSidebar={toggleSidebar}
          onCloseMobileMenu={handleCloseMobileMenu}
          userRole={currentUserRole}
        />
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-72 bg-[#1e3a8a] shadow-lg">
            <Sidebar 
              mobile 
              isCollapsed={false}
              onToggleSidebar={toggleSidebar}
              onCloseMobileMenu={handleCloseMobileMenu}
              userRole={currentUserRole}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden text-gray-600 hover:text-gray-900"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>

              {/* Page Title */}
              <div className="space-y-2">
                <h1 className="text-xl font-bold text-[#003285] transition-all duration-300">
                  {getCurrentPageName()}
                </h1>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Logged in as</span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-[#003285] to-[#0052cc] text-white shadow-sm hover:shadow-md transform hover:scale-105 transition-all duration-300 ease-in-out">
                    {formattedUserRoleLabel}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <Button variant="ghost" size="sm" className="relative text-gray-600 hover:text-gray-900">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs bg-red-500 text-white">
                  3
                </Badge>
              </Button>

              {/* User Menu */}
              <div className="relative" ref={userMenuRef}>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                >
                  <span className="hidden sm:inline text-sm font-bold">
                    {user ? `${user.first_name}` : ''}
                  </span>
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4" />
                  </div>
                </Button>

                {/* Dropdown Menu */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white shadow-lg rounded-lg overflow-hidden z-50 border border-gray-200">
                    <div className="px-4 py-3 border-b border-gray-200">
                      <div className="text-sm font-medium text-gray-800">
                        {user ? `${user.first_name} ${user.last_name}` : 'Admin User'}
                      </div>
                      <div className="text-xs text-gray-500 capitalize">{formattedUserRoleLabel}</div>
                    </div>
                    <button
                      type="button"
                      onClick={handleProfileClick}
                      className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-100 text-gray-700 transition-colors"
                    >
                      <User className="w-5 h-5" />
                      <span className="text-sm">My Profile & Settings</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLogoutClick}
                      className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-red-50 text-red-600 transition-colors border-t"
                    >
                      <LogOut className="w-5 h-5" />
                      <span className="text-sm font-medium">Logout</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Logout Confirmation Modal */}
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={handleCancelLogout}
            ></div>
            
            {/* Modal */}
            <div className="relative bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-fade-in-up">
              {/* Header */}
              <div className="bg-[#002B5C] px-6 py-4">
                <h3 className="text-xl font-bold text-white">Confirm Logout</h3>
              </div>
              
              {/* Content */}
              <div className="px-6 py-6">
                <p className="text-gray-700 text-base mb-2">
                  Are you sure you want to log out of your account? You will need to sign in again to access your features.
                </p>
              </div>
              
              {/* Actions */}
              <div className="px-6 py-4 bg-gray-50 flex items-center justify-end space-x-3">
                <Button
                  variant="outline"
                  onClick={handleCancelLogout}
                  className="border-gray-300 text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleConfirmLogout}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Confirm Logout
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-auto p-6 bg-gray-50">
            <div className="bg-white rounded-lg">
              <Outlet />
            </div>
          </div>
          
          {/* Sticky Footer - Always at bottom */}
          <footer className="bg-white border-t border-gray-200 py-3 px-6 mt-auto">
            <div className="text-center">
              <p className="text-sm text-[#003285] mb-2">
                © {new Date().getFullYear()} All rights reserved.
              </p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;