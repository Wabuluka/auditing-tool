import { 
  ExternalLink, 
  X, 
  CheckCircle,
  AlertCircle,
  FileText,
  Calendar,
  Clock,
  TrendingUp,
  ChevronDown,
  ClipboardCheck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

const ReviewerDashboardPage = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {/* Engagements Assigned Card */}
        <Card className="bg-white border border-gray-200 p-8 hover:shadow-lg transition-shadow">
          <div className="flex flex-col items-center text-center">
            <div className="bg-blue-50 rounded-full p-4 mb-4">
              <ExternalLink className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-sm font-semibold text-gray-700 tracking-wider mb-3">
              ENGAGEMENTS ASSIGNED
            </p>
            <p className="text-5xl font-bold text-blue-600 mb-2">
              24
            </p>
            <p className="text-sm text-gray-600 font-medium">
              +21% from last month
            </p>
          </div>
        </Card>

        {/* Pending Reviews Card */}
        <Card className="bg-white border border-gray-200 p-8 hover:shadow-lg transition-shadow">
          <div className="flex flex-col items-center text-center">
            <div className="bg-blue-50 rounded-full p-4 mb-4">
              <X className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-sm font-semibold text-gray-700 tracking-wider mb-3">
              PENDING REVIEWS
            </p>
            <p className="text-5xl font-bold text-blue-600 mb-2">
              7
            </p>
            <p className="text-sm text-gray-600 font-medium">
              5 overdue
            </p>
          </div>
        </Card>

        {/* Approved Documents Card */}
        <Card className="bg-white border border-gray-200 p-8 hover:shadow-lg transition-shadow">
          <div className="flex flex-col items-center text-center">
            <div className="bg-blue-50 rounded-full p-4 mb-4">
              <CheckCircle className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-sm font-semibold text-gray-700 tracking-wider mb-3">
              APPROVED DOCUMENTS
            </p>
            <p className="text-5xl font-bold text-blue-600 mb-2">
              128
            </p>
            <p className="text-sm text-gray-600 font-medium">
              +12% from last month
            </p>
          </div>
        </Card>

        {/* Rejected Documents Card */}
        <Card className="bg-white border border-gray-200 p-8 hover:shadow-lg transition-shadow">
          <div className="flex flex-col items-center text-center">
            <div className="bg-blue-50 rounded-full p-4 mb-4">
              <AlertCircle className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-sm font-semibold text-gray-700 tracking-wider mb-3">
              REJECTED DOCUMENTS
            </p>
            <p className="text-5xl font-bold text-blue-600 mb-2">
              14
            </p>
            <p className="text-sm text-gray-600 font-medium">
              -8% from last month
            </p>
          </div>
        </Card>
      </div>

      {/* Recent Activity and Upcoming Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Recent Activity */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {[
              {
                icon: FileText,
                iconColor: 'text-[#FFEA39]',
                iconBg: 'bg-[#FFEA39]/10',
                title: 'Document "Q4 Financials" approved.',
                time: '2 hours ago'
              },
              {
                icon: AlertCircle,
                iconColor: 'text-[#103a63]',
                iconBg: 'bg-[#103a63]/10',
                title: 'New engagement "Project Beta" assigned.',
                time: '1 day ago'
              },
              {
                icon: FileText,
                iconColor: 'text-[#FFEA39]',
                iconBg: 'bg-[#FFEA39]/10',
                title: 'Comment on "Marketing Plan" document.',
                time: '3 days ago'
              },
              {
                icon: FileText,
                iconColor: 'text-[#FFEA39]',
                iconBg: 'bg-[#FFEA39]/10',
                title: 'Document "Annual Report 2023" uploaded.',
                time: '1 week ago'
              }
            ].map((activity, index) => (
              <div 
                key={index} 
                className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors border-b border-gray-100 last:border-0"
              >
                <div className={`${activity.iconBg} p-2 rounded-lg flex-shrink-0`}>
                  <activity.icon className={`w-4 h-4 ${activity.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{activity.title}</p>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
                <button className="flex-shrink-0">
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Deadlines */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Deadlines</h2>
          <div className="space-y-3">
            {[
              {
                title: 'Review Project Alpha report',
                date: 'Due:2024-01-23',
                status: 'Urgent',
                statusColor: 'bg-[#103a63]'
              },
              {
                title: 'Audit financial statements',
                date: 'Due:2024-01-20',
                status: 'Pending',
                statusColor: 'bg-[#FFEA39] text-gray-900'
              },
              {
                title: 'Submit compliance document',
                date: 'Due:2024-01-18',
                status: 'Pending',
                statusColor: 'bg-[#FFEA39] text-gray-900'
              },
              {
                title: 'Client Onboarding process review',
                date: 'Due:2024-08-15',
                status: 'Pending',
                statusColor: 'bg-[#FFEA39] text-gray-900'
              },
              {
                title: 'Annual review meeting preparation',
                date: 'Due:2024-01-22',
                status: 'Overdue',
                statusColor: 'bg-red-500'
              }
            ].map((deadline, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-start gap-3 flex-1">
                  <Calendar className="w-4 h-4 text-gray-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{deadline.title}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3 text-gray-500" />
                      <span className="text-xs text-gray-600">{deadline.date}</span>
                    </div>
                  </div>
                </div>
                <Badge className={`${deadline.statusColor} text-white text-xs flex-shrink-0 ml-2`}>
                  {deadline.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions Section */}
      <Card className="p-6 mt-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button 
            onClick={() => navigate('/admin/workspace')}
            className="flex items-center justify-center gap-2 p-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium shadow-md hover:shadow-lg"
          >
            <ClipboardCheck className="w-5 h-5" />
            My Workspace
          </button>
          <button className="flex items-center justify-center gap-2 p-4 bg-white border-2 border-[#103a63] text-[#103a63] rounded-lg hover:bg-[#103a63] hover:text-white transition-colors font-medium">
            <FileText className="w-5 h-5" />
            Review Documents
          </button>
          <button className="flex items-center justify-center gap-2 p-4 bg-white border-2 border-[#103a63] text-[#103a63] rounded-lg hover:bg-[#103a63] hover:text-white transition-colors font-medium">
            <CheckCircle className="w-5 h-5" />
            Approve Submissions
          </button>
          <button className="flex items-center justify-center gap-2 p-4 bg-white border-2 border-[#103a63] text-[#103a63] rounded-lg hover:bg-[#103a63] hover:text-white transition-colors font-medium">
            <TrendingUp className="w-5 h-5" />
            View Analytics
          </button>
        </div>
      </Card>
    </div>
  );
};

export default ReviewerDashboardPage;
