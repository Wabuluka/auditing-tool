import {
     Home, Activity, FolderOpen, UserCog,
     Building2, FileText, Briefcase, GraduationCap, FileBarChart, Shield, Settings, ClipboardCheck
     // ClipboardCheck // Added a more appropriate icon for QA Review
} from "lucide-react";

// Define user roles
export type UserRole = 'Practicing Accountant' | 'ICPAU Admin' | 'Reviewer' | 'Engagement Partner' | 'QAR ICPAU' | 'Preparer' | 'SMP QA Reviewer';

export interface NavigationLink {
     name: string;
     icon: React.ElementType;
     path: string;
     layout: string;
     roles: UserRole[]; // Array of roles that can access this link
}

const links: NavigationLink[] = [
     {
          name: "Dashboard Overview",
          icon: Home,
          path: "/dashboard",
          layout: "admin",
          roles: ['Preparer', 'Reviewer', 'ICPAU Admin', 'Engagement Partner', 'QAR ICPAU', 'Practicing Accountant'] // Preparer dashboard overview
     },
     {
          name: "Client Profiling",
          icon: FolderOpen,
          path: "/clients",
          layout: "admin",
          roles: ['Practicing Accountant', 'Preparer', 'Engagement Partner', 'Reviewer'] // Same roles as profiling
     },
     {
          name: "My Workspace",
          icon: ClipboardCheck,
          path: "/workspace",
          layout: "admin",
          roles: ['Preparer', 'Reviewer'] // Preparer and Reviewer workspace
     },
     {
          name: "Workspace Management",
          icon: ClipboardCheck,
          path: "/workspace",
          layout: "admin",
          roles: ['Practicing Accountant', 'Engagement Partner']
     },
  
     {
          name: "Pre-Engagement",
          icon: FileText,
          path: "/pre-engagement",
          layout: "admin",
          roles: ['Preparer', 'Reviewer', 'Engagement Partner', 'Practicing Accountant'] // Preparer pre-engagement
     },
     {
          name: "Engagements",
          icon: Briefcase,
          path: "/engagements",
          layout: "admin",
          roles: ['Preparer', 'Engagement Partner', 'Reviewer','Practicing Accountant'] // All except ICPAU admin
     },
     {
          name: "Firm Accounts",
          icon: Building2,
          path: "/firms",
          layout: "admin",
          roles: ['ICPAU Admin', 'QAR ICPAU'] // Only ICPAU admin can create firm accounts
     },
     {
          name: "User Management",
          icon: UserCog,
          path: "/users",
          layout: "admin",
          roles: ['Practicing Accountant', 'ICPAU Admin', 'Engagement Partner'] // Only admins can manage users
     },
     {
          name: "Training Needs",
          icon: GraduationCap,
          path: "/training-needs",
          layout: "admin",
          roles: ['ICPAU Admin'] // Only ICPAU admin can access training needs
     },
     {
          name: "Reports & Audit",
          icon: FileBarChart,
          path: "/reports-audit",
          layout: "admin",
          roles: ['Preparer', 'Engagement Partner'] // SMP admin, Preparers,and Engagement Partners
     },
     {
          name: "Activity Logs",
          icon: Activity,
          path: "/activity-logs",
          layout: "admin",
          roles: ['Practicing Accountant', 'ICPAU Admin', 'Engagement Partner'] // Only admins can view activity logs
     },
     {
          name: "Client Files / CIA",
          icon: FolderOpen,
          path: "/client-files-cia",
          layout: "admin",
          roles: ['Practicing Accountant', 'Preparer', 'Engagement Partner'] // SMP admin, Preparers, and Engagement Partners
     },
     {
          name: "Role Management",
          icon: Shield,
          path: "/role-management",
          layout: "admin",
          roles: ['Practicing Accountant', 'ICPAU Admin', 'Engagement Partner'] // Only admins can manage roles
     },
     {
          name: "Smp QA Reviewer",
          icon: ClipboardCheck,
          path: "/qa-reviewer-smp",
          layout: "admin",
          roles: ['SMP QA Reviewer'] // All roles can access their profile
     }
     , {
          name: "Settings",
          icon: Settings,
          path: "/my-profile-settings",
          layout: "admin",
          roles: ['ICPAU Admin', 'Reviewer', 'Engagement Partner', 'QAR ICPAU', 'Practicing Accountant', 'Preparer'] // All roles can access their profile
     },
    
];

export default links; 