import { useState } from 'react';
import { 
  AlertCircle, 
  TrendingUp, 
  AlertTriangle,
  RefreshCw,
  FileText,
  BarChart3,
  Shield
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

const QarIcpauPage = () => {
  const [activeView] = useState<'dashboard'>('dashboard');

  const DashboardView = () => (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="border-b border-gray-200 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Quality Assurance Review Dashboard</h1>
            <p className="text-sm text-gray-600 mt-1">Monitor compliance and review quality across all engagements</p>
          </div>
        </div>
      </div>

      {/* Compliance Overview Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Compliance Donut Chart */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Overall Compliance</h2>
          <div className="flex items-center justify-center">
            <div className="relative w-48 h-48">
              {/* Donut Chart Simulation */}
              <svg viewBox="0 0 100 100" className="transform -rotate-90">
                {/* Non-Compliant - Gray */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#6B7280"
                  strokeWidth="12"
                  strokeDasharray="25.13 251.3"
                  strokeDashoffset="0"
                />
                {/* Partially Compliant - Yellow */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#FFEA39"
                  strokeWidth="12"
                  strokeDasharray="37.7 251.3"
                  strokeDashoffset="-25.13"
                />
                {/* Compliant - Blue */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#103a63"
                  strokeWidth="12"
                  strokeDasharray="188.5 251.3"
                  strokeDashoffset="-62.83"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">75%</div>
                  <div className="text-xs text-gray-600">Compliant</div>
                </div>
              </div>
            </div>
          </div>
          {/* Legend */}
          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#103a63]"></div>
                <span className="text-sm text-gray-700">Compliant</span>
              </div>
              <span className="text-sm font-medium text-gray-900">75%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FFEA39]"></div>
                <span className="text-sm text-gray-700">Partially Compliant</span>
              </div>
              <span className="text-sm font-medium text-gray-900">15%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                <span className="text-sm text-gray-700">Non-Compliant</span>
              </div>
              <span className="text-sm font-medium text-gray-900">10%</span>
            </div>
          </div>
        </Card>

        {/* Compliance by Category Bar Chart */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Compliance by Category</h2>
          
          {/* Chart Area */}
          <div className="relative h-64">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-12 flex flex-col justify-between text-xs text-gray-500">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>
            
            {/* Bars container */}
            <div className="ml-8 h-full flex items-end justify-around gap-4 pb-12">
              {[
                { category: 'Risk Assessment', value: 85 },
                { category: 'Internal Controls', value: 75 },
                { category: 'Documentation', value: 90 },
                { category: 'Tax Advisory', value: 80 }
              ].map((item, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  {/* Bar */}
                  <div className="w-full flex items-end justify-center h-48">
                    <div 
                      className="bg-[#D4AF37] rounded-t-md w-full transition-all duration-500 hover:opacity-80"
                      style={{ height: `${item.value}%` }}
                      title={`${item.category}: ${item.value}%`}
                    ></div>
                  </div>
                  {/* Category label */}
                  <span className="text-xs text-gray-600 font-medium text-center leading-tight">
                    {item.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Incident Alerts and Training Needs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Incident Alerts */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-600" />
            Incident Alerts
          </h2>
          <div className="space-y-4">
            {[
              {
                title: 'Client A: Revenue Recognition Issue',
                description: 'Inconsistent application of IFRS 15 observed in Q3 financial statements.',
                time: '2 hours ago',
                priority: 'high'
              },
              {
                title: 'SMP B: Internal Control Weakness',
                description: 'Lack of segregation of duties in cash handling procedures.',
                time: '1 day ago',
                priority: 'medium'
              },
              {
                title: 'Client C: Going Concern Risk',
                description: 'Significant doubt about entity\'s ability to continue as going concern.',
                time: '3 days ago',
                priority: 'high'
              },
              {
                title: 'SMP D: Audit Documentation Incomplete',
                description: 'Missing key audit evidence for material transactions.',
                time: '5 days ago',
                priority: 'medium'
              }
            ].map((alert, index) => (
              <div key={index} className="flex gap-3 p-3 bg-red-50 rounded-lg border border-red-100">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-sm font-semibold text-gray-900">{alert.title}</h3>
                    <Badge 
                      className={`text-xs ${
                        alert.priority === 'high' 
                          ? 'bg-red-500 text-white' 
                          : 'bg-yellow-500 text-white'
                      }`}
                    >
                      {alert.priority === 'high' ? 'High' : 'Medium'}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 mb-1">{alert.description}</p>
                  <span className="text-xs text-gray-500">{alert.time}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Training Needs Summary */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Training Needs Summary
          </h2>
          <div className="space-y-4">
            {[
              {
                icon: RefreshCw,
                title: 'IFRS Updates',
                description: 'Latest revisions of new IFRS standards.',
                status: 'recommended',
                color: 'text-blue-600'
              },
              {
                icon: BarChart3,
                title: 'Data Analytics in Auditing',
                description: 'Leveraging tools for anomaly detection and trend analysis.',
                status: 'in-progress',
                color: 'text-yellow-600'
              },
              {
                icon: Shield,
                title: 'Cybersecurity Auditing',
                description: 'Assessing IT-related controls in digital environments.',
                status: 'upcoming',
                color: 'text-green-600'
              },
              {
                icon: FileText,
                title: 'Audit Documentation Best Practices',
                description: 'Ensuring completeness and clarity in audit working papers.',
                status: 'recommended',
                color: 'text-purple-600'
              }
            ].map((training, index) => (
              <div key={index} className="flex gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <training.icon className={`w-5 h-5 ${training.color} flex-shrink-0 mt-0.5`} />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-sm font-semibold text-gray-900">{training.title}</h3>
                    <Badge className="text-xs bg-blue-500 text-white capitalize">
                      {training.status.replace('-', ' ')}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600">{training.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Benchmarking Data Table */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-gray-700" />
          Benchmarking Data
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">SMP Name</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Compliance Score</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Peer Average</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Variance</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Swift Audit Solutions', score: '92%', peer: '88%', variance: '+4%', status: 'Good', statusColor: 'bg-green-500' },
                { name: 'Apex Accounting Firm', score: '78%', peer: '88%', variance: '-10%', status: 'Needs Implementation', statusColor: 'bg-red-500' },
                { name: 'Elite Financial Services', score: '88%', peer: '88%', variance: '0%', status: 'Average', statusColor: 'bg-blue-500' },
                { name: 'Global Assurance Inc.', score: '95%', peer: '88%', variance: '+7%', status: 'Good', statusColor: 'bg-green-500' }
              ].map((row, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">{row.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-900 font-medium">{row.score}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{row.peer}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{row.variance}</td>
                  <td className="py-3 px-4">
                    <Badge className={`${row.statusColor} text-white text-xs`}>
                      {row.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {activeView === 'dashboard' && <DashboardView />}
    </div>
  );
};

export default QarIcpauPage;
