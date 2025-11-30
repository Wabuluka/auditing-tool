import { useState } from 'react';
import { 
  FileCheck, 
  Clock, 
  CheckCircle,  
  Calendar,
  ChevronDown,

} from 'lucide-react';

const ReviewerDashboard = () => {
  const [recentActivityFilter, setRecentActivityFilter] = useState('all');

  // Sample data for the dashboard
  const stats = [
    {
      title: "TOTAL USERS",
      value: "4",
      subtitle: "Across all roles",
      icon: FileCheck,
      iconBgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      title: "TOTAL REVIEWS",
      value: "0",
      subtitle: "0 of total reviews",
      detail: "Last 24 hours",
      icon: Clock,
      iconBgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      title: "TOTAL REPORTS",
      value: "0",
      subtitle: "Generated reports",
      detail: "This month",
      icon: CheckCircle,
      iconBgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    }
  ];

  const recentActivity = [
    {
      id: 1,
      title: "Document 'Q4 Financials' approved.",
      time: "3 hours ago",
      type: "approved"
    },
    {
      id: 2,
      title: "New assignment 'Project Blue' assigned.",
      time: "1 day ago",
      type: "assigned"
    },
    {
      id: 3,
      title: "Comment on 'Marketing Plan' document.",
      time: "2 days ago",
      type: "comment"
    },
    {
      id: 4,
      title: "Document 'Annual Report 2023' uploaded.",
      time: "1 week ago",
      type: "uploaded"
    }
  ];

  const upcomingDeadlines = [
    {
      id: 1,
      title: "Review Project Alpha contract",
      date: "Due 2024-10-22",
      priority: "high",
      status: "Review"
    },
    {
      id: 2,
      title: "Audit Q3 Financials report",
      date: "Due 2024-10-25",
      priority: "medium",
      status: "Pending"
    },
    {
      id: 3,
      title: "Finalize HR Policy document",
      date: "Due 2024-10-28",
      priority: "medium",
      status: "Pending"
    },
    {
      id: 4,
      title: "Client Onboarding process review",
      date: "Due 2024-11-01",
      priority: "low",
      status: "Pending"
    },
    {
      id: 5,
      title: "Weekly review meeting preparation",
      date: "Due 2024-11-03",
      priority: "high",
      status: "Pending"
    }
  ];

  // Use neutral/blue colors for priority
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-blue-500';
      case 'medium':
        return 'bg-blue-300';
      case 'low':
        return 'bg-gray-400';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Review':
        return 'bg-blue-100 text-blue-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="bg-blue-900 rounded-lg p-8 shadow-sm">
              <div className="flex flex-col items-center text-center">
                <div className="bg-blue-800 rounded-full p-4 mb-4">
                  <IconComponent className="h-8 w-8 text-blue-200" />
                </div>
                <p className="text-sm font-semibold text-blue-100 tracking-wider mb-3">
                  {stat.title}
                </p>
                <p className="text-5xl font-bold text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-blue-200 font-medium">
                  {stat.subtitle}
                </p>
                {stat.detail && (
                  <p className="text-xs text-blue-300 mt-1">
                    {stat.detail}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-blue rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
              <div className="relative">
                <select 
                  value={recentActivityFilter}
                  onChange={(e) => setRecentActivityFilter(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Activities</option>
                  <option value="approved">Approved</option>
                  <option value="pending">Pending</option>
                  <option value="rejected">Rejected</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="h-2 w-2 bg-blue-500 rounded-full mt-2"></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Upcoming Deadlines</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {upcomingDeadlines.map((deadline) => (
                <div key={deadline.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`h-3 w-3 rounded-full ${getPriorityColor(deadline.priority)}`}></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{deadline.title}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Calendar className="h-3 w-3 text-gray-400" />
                        <p className="text-xs text-gray-500">{deadline.date}</p>
                      </div>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(deadline.status)}`}>
                    {deadline.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewerDashboard;