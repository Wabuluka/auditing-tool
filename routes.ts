import { lazy } from 'react';
import Loadable from './src/components/Loadable'
import type { UserRole } from './links';
import PlanningMeetingAgenda from './src/pages/admin/Planningmeetingagenda';
import TeamBriefingAgenda from './src/pages/admin/Teambriefingagenda';
import GoingConcernReview from './src/pages/admin/Goingconcernreview';
import PermanentFileChecklist from './src/pages/admin/Permanentfilechecklist';
import SystemNotes from './src/pages/admin/Systemnotes';
// const PreparerDashboard = Loadable(lazy(() => import('./src/pages/preparer/PreparerDashboard')));
// const ReviewerDashboard = Loadable(lazy(() => import('./src/pages/Reviewer/ReviewerDasboard')));
const ClientSetup = Loadable(lazy(() => import('./src/pages/preparer/ClientSetup')));
const ClientAcceptanceForm = Loadable(lazy(() => import('./src/pages/preparer/ClientAcceptanceForm')));
const UserManagementPage = Loadable(lazy(() => import('./src/pages/admin/UserManagementPage')));
const PreEngagementPage = Loadable(lazy(() => import('./src/pages/admin/PreEngagementPage')));
const TrainingNeedsPage = Loadable(lazy(() => import('./src/pages/admin/TrainingNeedsPage')));
const ReportsAuditPage = Loadable(lazy(() => import('./src/pages/admin/ReportsAuditPage')));
const ActivityLogsPage = Loadable(lazy(() => import('./src/pages/admin/ActivityLogsPage')));
const ClientFilesPage = Loadable(lazy(() => import('./src/pages/admin/ClientFilesPage')));
const ClientProfilingPage = Loadable(lazy(() => import('./src/pages/admin/ClientProfilingPage')));
const RoleManagementPage = Loadable(lazy(() => import('./src/pages/admin/RoleManagementPage')));
const AddRolePage = Loadable(lazy(() => import('./src/pages/admin/AddRolePage')));
const AddEngagementPage = Loadable(lazy(() => import('./src/pages/admin/AddEngagementPage')));
const EngagementsPage = Loadable(lazy(() => import('./src/pages/admin/EngagementsPage')));
const FieldWorkPage = Loadable(lazy(() => import('./src/pages/admin/FieldWorkPage')));
const ProfileSettingsPage = Loadable(lazy(() => import('./src/pages/admin/ProfileSettingsPage')));
const IcpauAdminPage = Loadable(lazy(() => import('./src/pages/admin/IcpauAdminPage')));
const QarIcpauPage = Loadable(lazy(() => import('./src/pages/admin/QarIcpauPage')));
const PreparerDashboardPage = Loadable(lazy(() => import('./src/pages/admin/PreparerDashboardPage')));
const ReviewerDashboardPage = Loadable(lazy(() => import('./src/pages/admin/ReviewerDashboardPage')));
const SmpAdminPage = Loadable(lazy(() => import('./src/pages/admin/SmpAdminPage')));
const FirmCreationPage = Loadable(lazy(() => import('./src/pages/admin/SMPAdminAccountsPage')));
const AddUserFormPage = Loadable(lazy(() => import('./src/pages/admin/AddUsersFormPage')));
const PlanningDashboard = Loadable(lazy(() => import('./src/pages/admin/AuditPlanningPage')));
const MaterialityAssessmentForm = Loadable(lazy(() => import('./src/pages/admin/Materialityassessmentform')));
const ClientsPage = Loadable(lazy(() => import('./src/pages/preparer/Clients')));
const FirmFormPage  = Loadable(lazy(() => import('./src/pages/admin/FirmFormPage')));
const FraudRiskAssessment = Loadable(lazy(() => import('./src/pages/admin/Fraudriskassessmentform')));
const BroughtForwardPoints = Loadable(lazy(() => import('./src/pages/admin/Broughtforward')));
const SamplingPlan = Loadable(lazy(() => import('./src/pages/admin/Sampling')));
const RiskAssessment = Loadable(lazy(() => import('./src/pages/admin/Riskassessment')));
const TimeBudgets = Loadable(lazy(() => import('./src/pages/admin/Budgets')));
const MyWorkspacePage = Loadable(lazy(() => import('./src/pages/shared/MyWorkspacePage')));
const AdminWorkspacePage = Loadable(lazy(() => import('./src/pages/admin/AdminWorkspacePage')));
const AnalyticalReview = Loadable(lazy(() => import('./src/pages/admin/AnalyticalReview')));
const EntityBusinessAndEnvironment = Loadable(lazy(() => import('./src/pages/admin/EntityBusinessAndEnvironment')));
const InternalControlTechnology = Loadable(lazy(() => import('./src/pages/admin/InternalControlTechnology')));
const AuditStrategyPage = Loadable(lazy(() => import('./src/pages/AuditStrategyPage')));
const InternalControlForm = Loadable(lazy(() => import('./src/components/InternalControl/InternalControlForm')));
const PlanningChecklist = Loadable(lazy(() => import('./src/pages/admin/Auditplanningchecklist')));
const ClientAcceptanceDetails = Loadable(lazy(() => import('./src/pages/admin/ClientAcceptanceDetails')));
const testclient = Loadable(lazy(() => import('./src/pages/admin/AdminCompanyDetails/CompanyDetails')));

interface Route {
  path: string;
  layout: string;
  name: string;
  component: React.ElementType;
  roles: UserRole[]; // Add roles field
}

const routes: Route[] = [
    {
      path: "/pre-engagement/:id",
      layout: "admin",
      name: "Client Acceptance Details",
      component: ClientAcceptanceDetails,
      roles: ['Preparer', 'Practicing Accountant', 'Reviewer', 'Engagement Partner']
    },
    
     {
      path: "/test",
      layout: "admin",
      name: "Client Acceptance Details",
      component: testclient,
      roles: ['Preparer', 'Practicing Accountant', 'Reviewer', 'Engagement Partner']
    },
    

    
  {
    path: "/dashboard",
    layout: "admin",
    name: "Icpau Admin Dashboard",
    component: IcpauAdminPage,
    roles: ['ICPAU Admin']
  },
  {
    path: "/dashboard",
    layout: "admin",
    name: "QAR ICPAU Dashboard",
    component: QarIcpauPage,
    roles: ['QAR ICPAU']
  },
  {
    path: "/dashboard",
    layout: "admin",
    name: "Preparer Dashboard",
    component: PreparerDashboardPage,
    roles: ['Preparer']
  },
  {
    path: "/dashboard",
    layout: "admin",
    name: "Reviewer Dashboard",
    component: ReviewerDashboardPage,
    roles: ['Reviewer']
  },
  {
    path: "/dashboard",
    layout: "admin",
    name: "SMP Admin Dashboard",
    component: SmpAdminPage,
    roles: ['Engagement Partner', 'Practicing Accountant']
  },
  {
    path: "/clients",
    layout: "admin",
    name: "Clients",
    component: ClientsPage,
    roles: ['Practicing Accountant', 'Preparer', 'Engagement Partner', 'Reviewer']
  },
  {
    path: "/workspace",
    layout: "admin",
    name: "My Workspace",
    component: MyWorkspacePage,
    roles: ['Preparer', 'Reviewer']
  },
  {
    path: "/workspace",
    layout: "admin",
    name: "Workspace Management",
    component: AdminWorkspacePage,
    roles: ['Practicing Accountant', 'Engagement Partner']
  },
  {
    path: "/client-acceptance",
    layout: "admin",
    name: "Client Acceptance",
    component: ClientSetup,
    roles: ['Preparer', 'Practicing Accountant', 'Reviewer', 'Engagement Partner']
  },
  {
    path: "/client-acceptance-form",
    layout: "admin",
    name: "Client Acceptance Form",
    component: ClientAcceptanceForm,
    roles: ['Preparer', 'Practicing Accountant', 'Reviewer', 'Engagement Partner']
  },
  {
    path: "/users",
    layout: "admin",
    name: "User Management",
    component: UserManagementPage,
    roles: ['Practicing Accountant', 'ICPAU Admin', 'Engagement Partner']
  },
  {
    path: "/pre-engagement",
    layout: "admin",
    name: "Pre-Engagement",
    component: PreEngagementPage,
    roles: ['Preparer', 'Practicing Accountant', 'Reviewer', 'Engagement Partner']
  },
  {
    path: "/training-needs",
    layout: "admin",
    name: "Training Needs",
    component: TrainingNeedsPage,
    roles: ['ICPAU Admin']
  },
  {
    path: "/reports-audit",
    layout: "admin",
    name: "Reports & Audit",
    component: ReportsAuditPage,
    roles: ['Practicing Accountant', 'Preparer', 'Engagement Partner']
  },
  {
    path: "/activity-logs",
    layout: "admin",
    name: "Activity Logs",
    component: ActivityLogsPage,
    roles: ['Practicing Accountant', 'ICPAU Admin', 'Engagement Partner']
  },
  {
    path: "/firms",
    layout: "admin",
    name: "Firms",
    component: FirmCreationPage,
    roles: ['ICPAU Admin', 'QAR ICPAU']
  },
  {
    path: "/client-files-cia",
    layout: "admin",
    name: "Client Files / CIA",
    component: ClientFilesPage,
    roles: ['Practicing Accountant', 'Preparer', 'Engagement Partner']
  },
  {
    path: "/client-profiling",
    layout: "admin",
    name: "Client Profiling",
    component: ClientProfilingPage,
    roles: ['Practicing Accountant', 'Preparer', 'Engagement Partner', 'Reviewer']
  },
  {
    path: "/role-management",
    layout: "admin",
    name: "Role Management",
    component: RoleManagementPage,
    roles: ['Practicing Accountant', 'ICPAU Admin', 'Engagement Partner']
  },
  {
    path: "/role-management/add",
    layout: "admin",
    name: "Add Role",
    component: AddRolePage,
    roles: ['Practicing Accountant', 'ICPAU Admin', 'Engagement Partner']
  },
  {
    path: "/engagements",
    layout: "admin",
    name: "Engagements",
    component: EngagementsPage,
    roles: ['Practicing Accountant', 'Preparer', 'Engagement Partner', 'Reviewer']
  },
  {
    path: "/engagements/add",
    layout: "admin",
    name: "Add Engagement",
    component: AddEngagementPage,
    roles: ['Practicing Accountant', 'Preparer', 'Engagement Partner', 'Reviewer']
  },
  {
    path: "/field-work",
    layout: "admin",
    name: "Field Work",
    component: FieldWorkPage,
    roles: ['Practicing Accountant', 'Preparer', 'Engagement Partner', 'Reviewer']
  },
  {
    path: "/my-profile-settings",
    layout: "admin",
    name: "Settings",
    component: ProfileSettingsPage,
    roles: ['ICPAU Admin', 'Reviewer', 'Engagement Partner', 'QAR ICPAU', 'Practicing Accountant', 'Preparer']
  },
  {
    path: "/users/add",
    layout: "admin",
    name: "Add User",
    component: AddUserFormPage,
    roles: ['Practicing Accountant', 'ICPAU Admin', 'Engagement Partner']
  },
  {
    path: "/firms/add",
    layout: "admin",
    name: "Add Firm",
    component: FirmFormPage,
    roles: ['ICPAU Admin']
  },
  {
    path: "/audit-planning/:id",
    layout: "admin",
    name: "Audit Planning",
    component: PlanningDashboard,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer', 'Reviewer']
  },
  {
    path: "/audit-planning/materiality/",
    layout: "admin",
    name: "Materiality",
    component: MaterialityAssessmentForm,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
  },
  {
    path: "/audit-planning/fraud-risk",
    layout: "admin",
    name: "Fraud Risk Assessment",
    component: FraudRiskAssessment,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
  },
  {
    path: "/audit-planning/risk-assessment",
    layout: "admin",
    name: "Risk Assessment",
    component: RiskAssessment,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
  },
  {
    path: "/audit-planning/brought-forward",
    layout: "admin",
    name: "Brought Forward Points",
    component: BroughtForwardPoints,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
  },
  {
    path: "/audit-planning/sampling",
    layout: "admin",
    name: "Sampling Plan",
    component: SamplingPlan,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
  },
  {
    path: "/audit-planning/time-budgets",
    layout: "admin",
    name: "Time Budgets",
    component: TimeBudgets,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
  },
  {
    path: "/audit-planning/analytical-review",
    layout: "admin",
    name: "Analytical Review",
    component: AnalyticalReview,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
  },
  {
    path: "/audit-planning/entity-business",
    layout: "admin",
    name: "Entity Understanding",
    component: EntityBusinessAndEnvironment,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
  },
  {
    path: "/audit-planning/control-technology",
    layout: "admin",
    name: "Internal Control Technology",
    component: InternalControlTechnology,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
  },
  {
    path: "/audit-planning/audit-strategy",
    layout: "admin",
    name: "Audit Strategy",
    component: AuditStrategyPage,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
  },
  {
    path: "/audit-planning/entity-internal-control",
    layout: "admin",
    name: "Internal Control Assessment",
    component: InternalControlForm,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
  },
  {
    path: "/audit-planning/planning-checklist",
    layout: "admin",
    name: "Audit Planning Checklist",
    component: PlanningChecklist,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
  },
  {
    path: "/audit-planning/planning-meeting",
    layout: "admin",
    name: "Planning Meeting Agenda",
    component: PlanningMeetingAgenda,
    roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
  },
  {
     path: "/audit-planning/team-briefing",
     layout: "admin",
     name: "Team Briefing",
     component: TeamBriefingAgenda,
     roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
 },
 {
      path: "/audit-planning/going-concern",
      layout: "admin",
      name: "Going Concern",
      component: GoingConcernReview,
      roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
 },
 {
      path: "/audit-planning/permanent-file-review",
      layout: "admin",
      name: "Permanent File Checklist",
      component: PermanentFileChecklist,
      roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
},
{
  path: "/audit-planning/system-notes",
  layout: "admin",
  name: "System Notes",
  component: SystemNotes,
  roles: ['Practicing Accountant', 'Engagement Partner', 'Preparer']
}
];

export default routes;