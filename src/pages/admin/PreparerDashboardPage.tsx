import { useNavigate } from 'react-router-dom';
import React from 'react';
import { 
  Users, 
  FileCheck, 
  Activity, 
  Clock,
  ArrowUpRight,
  FileText,
  Bell,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

const PreparerDashboard = () => {
  const navigate = useNavigate();

  // Set document title for this dashboard
  React.useEffect(() => {
    document.title = 'Preparer Dashboard Overview - Audit Portal';
  }, []);

  // Sample data - replace with actual data from your API
  const stats = [
    {
      title: "Total Clients",
      value: "1,245",
      subtitle: "Increased by 20% this quarter",
      icon: Users,
      trend: "up",
      color: "bg-blue-100"
    },
    {
      title: "Pending Submissions", 
      value: "12",
      subtitle: "Awaiting partner review",
      icon: FileCheck,
      trend: "neutral",
      color: "bg-blue-100"
    },
    {
      title: "Open Engagements",
      value: "87",
      subtitle: "Currently in progress",
      icon: Activity,
      trend: "up", 
      color: "bg-blue-100"
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: "client",
      title: "Sarah Johnson onboarded a new client, 'Global Innovations Ltd'",
      time: "2 hours ago",
      icon: Users,
      iconColor: "text-blue-600"
    },
    {
      id: 2,
      type: "engagement", 
      title: "Engagement for 'Tech Solutions Inc.' updated to 'In Review'",
      time: "4 hours ago",
      icon: FileText,
      iconColor: "text-green-600"
    },
    {
      id: 3,
      type: "document",
      title: "Reviewed new documents for 'Pioneer Ventures Group'",
      time: "1 day ago", 
      icon: CheckCircle,
      iconColor: "text-purple-600"
    },
    {
      id: 4,
      type: "reminder",
      title: "Follow-up reminder set for 'Summit Financial Group'",
      time: "1 day ago",
      icon: Bell,
      iconColor: "text-yellow-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Welcome Back, John Doe!</h1>
            <p className="text-gray-600 mt-1">Here's an overview of your client engagement workflow.</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Statistics Cards - Updated with Dashboard styles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200">
              <div className="flex flex-col items-center text-center">
                <div className="bg-blue-50 p-4 rounded-full mb-4">
                  <stat.icon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-3">
                  {stat.title}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="text-5xl font-black text-blue-600 leading-none">
                    {stat.value}
                  </div>
                  {stat.trend === "up" && (
                    <ArrowUpRight className="w-6 h-6 text-green-500 flex-shrink-0" />
                  )}
                </div>
                <div className="text-sm font-medium text-gray-500">
                  {stat.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activities Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Recent Activities */}
          <Card className="bg-white shadow-sm border border-gray-200">
            <CardHeader className="border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">
                  Recent Activities
                </h3>
                <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                  View all
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-0">
                {recentActivities.map((activity, index) => (
                  <div 
                    key={activity.id} 
                    className={`flex items-start space-x-4 p-4 hover:bg-gray-50 transition-colors ${
                      index !== recentActivities.length - 1 ? 'border-b border-gray-100' : ''
                    }`}
                  >
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <activity.icon className={`h-5 w-5 ${activity.iconColor}`} />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 font-medium leading-5">
                        {activity.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions or Additional Info */}
          <Card className="bg-white shadow-sm border border-gray-200">
            <CardHeader className="border-b border-gray-100">
              <h3 className="text-xl font-semibold text-gray-900">
                Quick Actions
              </h3>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <Button 
                  className="w-full bg-[#1e3a8a] hover:bg-[#1e40af] text-white justify-start" 
                  size="lg"
                  onClick={() => navigate('/admin/clients/setup')}
                >
                  <Users className="h-5 w-5 mr-3" />
                  Add New Client
                </Button>
                <Button variant="outline" className="w-full justify-start border-gray-300 hover:bg-gray-50" size="lg">
                  <FileCheck className="h-5 w-5 mr-3" />
                  Create Engagement
                </Button>
                <Button variant="outline" className="w-full justify-start border-gray-300 hover:bg-gray-50" size="lg">
                  <Activity className="h-5 w-5 mr-3" />
                  View Reports
                </Button>
                
                {/* Status Indicators */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">System Status</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">All Systems</span>
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Operational
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Data Sync</span>
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Up to date
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Client Lists Section */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader className="border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-gray-900">
                Client Lists
              </h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by client name..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-80"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-6 font-medium text-gray-500 uppercase tracking-wider text-sm">
                      CLIENT NAME
                    </th>
                    <th className="text-left py-3 px-6 font-medium text-gray-500 uppercase tracking-wider text-sm">
                      INDUSTRY
                    </th>
                    <th className="text-left py-3 px-6 font-medium text-gray-500 uppercase tracking-wider text-sm">
                      PROPOSED STATUS
                    </th>
                    <th className="text-left py-3 px-6 font-medium text-gray-500 uppercase tracking-wider text-sm">
                      ACTION
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div>
                        <div className="font-medium text-gray-900">Phionah Testing LLC</div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-gray-900">Financial</span>
                    </td>
                    <td className="py-4 px-6">
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                        Approved
                      </Badge>
                    </td>
                    <td className="py-4 px-6">
                      <Button 
                        className="bg-[#1e3a8a] hover:bg-[#1e40af] text-yellow-400 hover:text-yellow-300"
                        onClick={() => navigate('/preparer/client-setup')}
                      >
                        Start Client Setup
                      </Button>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div>
                        <div className="font-medium text-gray-900">Tech Solutions Ltd</div>
                        <div className="text-sm text-gray-500">Corporation</div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-gray-900">IT Services</span>
                    </td>
                    <td className="py-4 px-6">
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                        Approved
                      </Badge>
                    </td>
                    <td className="py-4 px-6">
                      <Button 
                        className="bg-[#1e3a8a] hover:bg-[#1e40af] text-yellow-400 hover:text-yellow-300"
                        onClick={() => navigate('/preparer/client-setup')}
                      >
                        Start Client Setup
                      </Button>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div>
                        <div className="font-medium text-gray-900">Green Energy Corp</div>
                        <div className="text-sm text-gray-500">Public Company</div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-gray-900">Renewable Energy</span>
                    </td>
                    <td className="py-4 px-6">
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                        Approved
                      </Badge>
                    </td>
                    <td className="py-4 px-6">
                      <Button 
                        className="bg-[#1e3a8a] hover:bg-[#1e40af] text-yellow-400 hover:text-yellow-300"
                        onClick={() => navigate('/preparer/client-setup')}
                      >
                        Start Client Setup
                      </Button>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div>
                        <div className="font-medium text-gray-900">Healthcare Partners</div>
                        <div className="text-sm text-gray-500">Partnership</div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-gray-900">Medical Services</span>
                    </td>
                    <td className="py-4 px-6">
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                        Approved
                      </Badge>
                    </td>
                    <td className="py-4 px-6">
                      <Button 
                        className="bg-[#1e3a8a] hover:bg-[#1e40af] text-yellow-400 hover:text-yellow-300"
                        onClick={() => navigate('/preparer/client-setup')}
                      >
                        Start Client Setup
                      </Button>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div>
                        <div className="font-medium text-gray-900">Manufacturing Industries</div>
                        <div className="text-sm text-gray-500">LLC</div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-gray-900">Consumer Goods</span>
                    </td>
                    <td className="py-4 px-6">
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                        Approved
                      </Badge>
                    </td>
                    <td className="py-4 px-6">
                      <Button 
                        className="bg-[#1e3a8a] hover:bg-[#1e40af] text-yellow-400 hover:text-yellow-300"
                        onClick={() => navigate('/preparer/client-setup')}
                      >
                        Start Client Setup
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PreparerDashboard;
