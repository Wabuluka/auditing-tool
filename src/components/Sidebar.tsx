import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { Button } from './ui/button';
import links from '../../links';
import { filterLinksByRole } from '../lib/utils';
import type { UserRole } from '../../links';
import { useAppDispatch } from '../store/hooks';
import { logoutUser } from '../store/slices/authSlice';

interface SidebarProps {
  mobile?: boolean;
  isCollapsed: boolean;
  onToggleSidebar: () => void;
  onCloseMobileMenu: () => void;
  userRole: UserRole; // Add userRole prop
}

const Sidebar: React.FC<SidebarProps> = ({ 
  mobile = false, 
  isCollapsed, 
  onToggleSidebar, 
  onCloseMobileMenu,
  userRole
}) => {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Filter links based on user role
  const filteredLinks = filterLinksByRole(links, userRole);

  // Function to check if a link should be active based on current path
  const isLinkActive = (linkPath: string): boolean => {
    const currentPath = location.pathname;
    
    // Special case for Client Acceptance link - should be active for client-acceptance-form too
    if (linkPath === '/client-acceptance') {
      return currentPath === '/admin/client-acceptance' || currentPath === '/admin/client-acceptance-form';
    }
    
    // Special case for Clients link - should be active for client-profiling and client-acceptance-form too
    if (linkPath === '/clients') {
      return currentPath === '/admin/clients' || 
             currentPath === '/admin/client-profiling' || 
             currentPath === '/admin/client-acceptance-form';
    }
    
    // Special case for Engagements link - should be active for add engagement too
    if (linkPath === '/engagements') {
      return (
        currentPath === '/admin/engagements' ||
        currentPath === '/admin/engagements/add' ||
        currentPath.startsWith('/admin/audit-planning/')
      );
    }
    
    // Special case for audit-planning - should be active for all sub-routes
    if (linkPath === '/audit-planning') {
      return currentPath.startsWith('/admin/audit-planning');
    }
    if (linkPath === '/firms') {
      return currentPath === '/admin/firms' || currentPath.startsWith('/admin/firms/');
    }

    if (linkPath === '/users') {
      return currentPath === '/admin/users' || currentPath.startsWith('/admin/users/');
    }
    if(linkPath === '/pre-engagement'){
      return currentPath === '/admin/pre-engagement' || currentPath.startsWith('/admin/pre-engagement/');
    }
    
    // Default exact match
    return currentPath === `/admin${linkPath}`;
  };

  // Determine background color based on user role
  const isICPAUUser = userRole === 'ICPAU Admin' || userRole === 'QAR ICPAU';
  const bgColor = isICPAUUser ? 'bg-[#1e3a8a]' : 'bg-[#1A3D64]'; // Blue for ICPAU, Darker slate for SMP
  const borderColor = isICPAUUser ? 'border-blue-600' : 'border-slate-700';
  const hoverBgColor = isICPAUUser ? 'hover:bg-blue-700' : 'hover:bg-slate-400';

  const handleLogoutClick = () => {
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

  return (
    <div className={`${mobile ? 'w-full' : isCollapsed ? 'w-16' : 'w-64'} ${bgColor} text-white flex flex-col transition-all duration-300 min-h-screen`}>
      {/* Header */}
      <div className={`p-4 border-b ${borderColor}`}>
        <div className="flex items-center justify-between">
          {(!isCollapsed || mobile) && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className={`${isICPAUUser ? 'text-blue-600' : 'text-slate-900'} font-bold text-sm`}>
                  {isICPAUUser ? 'IC' : 'SM'}
                </span>
              </div>
              <span className="font-semibold text-sm">Dashboard</span>
            </div>
          )}
          {!mobile && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleSidebar}
              className={`text-white ${hoverBgColor} p-1 h-auto`}
            >
              {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {filteredLinks.map((link, index) => {
          const Icon = link.icon;
          const isActive = isLinkActive(link.path);
          
          return (
            <NavLink
              key={index}
              to={`/admin${link.path}`}
              onClick={onCloseMobileMenu}
              className={`w-full flex items-center ${isCollapsed && !mobile ? 'justify-center' : 'space-x-3'} px-3 py-2.5 rounded-lg transition-all text-left group no-underline ${
                isActive 
                  ? 'bg-yellow-400 text-blue-900 font-medium shadow-sm' 
                  : `text-blue-100 ${hoverBgColor} hover:text-white`
              }`}
              title={isCollapsed && !mobile ? link.name : undefined}
            >
              <Icon className={`h-5 w-5 flex-shrink-0 ${isActive ? 'text-blue-900' : `${isICPAUUser ? 'text-blue-200' : 'text-slate-300'} group-hover:text-white`}`} />
              {(!isCollapsed || mobile) && (
                <span className="text-sm font-medium">{link.name}</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout Button at Bottom */}
      <div className={`p-4 border-t ${borderColor}`}>
        <button
          onClick={handleLogoutClick}
          className={`w-full flex items-center ${isCollapsed && !mobile ? 'justify-center' : 'space-x-3'} px-3 py-2.5 rounded-lg transition-all text-left group text-blue-100 ${hoverBgColor} hover:text-white`}
          title={isCollapsed && !mobile ? 'Logout' : undefined}
        >
          <LogOut className={`h-5 w-5 flex-shrink-0 ${isICPAUUser ? 'text-blue-200' : 'text-slate-300'} group-hover:text-white`} />
          {(!isCollapsed || mobile) && (
            <span className="text-sm font-medium">Logout</span>
          )}
        </button>
      </div>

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
    </div>
  );
};

export default Sidebar;