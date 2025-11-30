import React, { useState } from 'react';
import { 
  Cloud, CheckCircle, AlertCircle, TrendingUp, Clock, FileCheck, Users
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';

interface SMPData {
  name: string;
  lastAccessed: string;
  reviews: number;
}

interface LowPerformingSMP {
  name: string;
  score: number;
  training: string;
}

interface ActivityItem {
  type: 'completed' | 'accepted' | 'requested' | 'synced';
  text: string;
  time: string;
  icon: React.ReactNode;
}

const AuditDashboard: React.FC = () => {
  const { user } = useAuth();
  console.log('Logged in user:', user);
  const [activeView] = useState<'dashboard' | 'profile'>('dashboard');
  const topEngagementData: SMPData[] = [
    { name: 'SMP Alpha', lastAccessed: '2 days ago', reviews: 15 },
    { name: 'SMP Beta', lastAccessed: '5 days ago', reviews: 12 },
    { name: 'SMP Gamma', lastAccessed: '10 days ago', reviews: 8 },
  ];

  const lowPerformingData: LowPerformingSMP[] = [
    { name: 'SMP Zeta', score: 55, training: 'Required' },
    { name: 'SMP Eta', score: 60, training: 'Not Required' },
  ];

  const scoreDistribution = [
    { range: '81-100', percentage: 85, color: 'bg-blue-600' },
    { range: '61-80', percentage: 70, color: 'bg-blue-500' },
    { range: '41-60', percentage: 40, color: 'bg-yellow-500' },
    { range: '21-40', percentage: 20, color: 'bg-red-500' },
    { range: '0-20', percentage: 10, color: 'bg-red-600' },
  ];

  const recentActivities: ActivityItem[] = [
    {
      type: 'completed',
      text: 'Reviewer A completed review for SMP Zeta',
      time: '2 hours ago',
      icon: <CheckCircle size={16} className="text-green-500" />
    },
    {
      type: 'accepted',
      text: 'Reviewer B accepted SMP Beta',
      time: '5 hours ago',
      icon: <CheckCircle size={16} className="text-blue-500" />
    },
    {
      type: 'requested',
      text: 'Reviewer D requested access to SMP Delta',
      time: '8 hours ago',
      icon: <AlertCircle size={16} className="text-yellow-500" />
    },
    {
      type: 'synced',
      text: 'System synced 50 files from cloud',
      time: '2 days ago',
      icon: <Cloud size={16} className="text-gray-500" />
    },
  ];

  const DashboardView = () => (
    <div className="flex-1 overflow-auto bg-gray-50">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Regulatory Analytics Dashboard</h1>
          <div className="mt-1 flex items-center gap-4 text-sm text-gray-500">
            <span>SMP, Reviewer, Report Issuer</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-600">Total SMPs Registered</div>
            <Users size={20} className="text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">04</div>
          <div className="text-xs text-green-600 mt-1 flex items-center">
            <TrendingUp size={12} className="mr-1" />
            +5.2% from last month
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-600">Reviewed SMPs</div>
            <FileCheck size={20} className="text-yellow-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">04</div>
          <div className="text-xs text-green-600 mt-1 flex items-center">
            <TrendingUp size={12} className="mr-1" />
            +12.8% from last month
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-600">Pending Reviews</div>
            <Clock size={20} className="text-red-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">02</div>
          <div className="text-xs text-orange-600 mt-1 flex items-center">
            <TrendingUp size={12} className="mr-1" />
            +2.1% from last month
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-600">ISA Compliance Rate</div>
            <CheckCircle size={20} className="text-green-500" />
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-20 h-20">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle cx="40" cy="40" r="32" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                <circle 
                  cx="40" 
                  cy="40" 
                  r="32" 
                  stroke="#3b82f6" 
                  strokeWidth="8" 
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 32 * 0.85} ${2 * Math.PI * 32}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-blue-600">15%</span>
              </div>
            </div>
            <div className="text-xs text-green-600 flex items-center">
              <TrendingUp size={12} className="mr-1" />
              +3.5%
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* SMP Engagement */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">SMP Engagement</h2>
            <span className="text-2xl font-bold text-gray-900">01</span>
          </div>
          <div className="relative w-40 h-40 mx-auto">
            <svg className="w-40 h-40 transform -rotate-90">
              <circle cx="80" cy="80" r="60" stroke="#e5e7eb" strokeWidth="16" fill="none" />
              <circle 
                cx="80" 
                cy="80" 
                r="60" 
                stroke="#3b82f6" 
                strokeWidth="16" 
                fill="none"
                strokeDasharray={`${2 * Math.PI * 60 * 0.7} ${2 * Math.PI * 60}`}
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Engagement Leaderboard */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Engagement Leaderboard (Top 5)</h2>
          <div className="space-y-3">
            <div className="grid grid-cols-3 text-xs font-semibold text-gray-500 uppercase pb-2 border-b">
              <div>SMP Name</div>
              <div>Last Accessed</div>
              <div className="text-right">Number of Reviews</div>
            </div>
            {topEngagementData.map((smp, index) => (
              <div key={index} className="grid grid-cols-3 text-sm py-2 border-b border-gray-100 hover:bg-gray-50 rounded px-2 transition-colors duration-150">
                <div className="font-medium text-gray-900">{smp.name}</div>
                <div className="text-gray-600">{smp.lastAccessed}</div>
                <div className="text-right font-semibold text-gray-900">{smp.reviews}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* SMP Scores Distribution */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">SMP Scores Distribution</h2>
          <div className="space-y-4">
            {scoreDistribution.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{item.range}</span>
                  <span className="text-sm text-gray-500">{item.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`${item.color} h-3 rounded-full transition-all duration-500`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low-Performing & Training Required */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Low-Performing & Training Required</h2>
          <div className="space-y-3">
            <div className="grid grid-cols-3 text-xs font-semibold text-gray-500 uppercase pb-2 border-b">
              <div>SMP Name</div>
              <div>Score</div>
              <div>Training</div>
            </div>
            {lowPerformingData.map((smp, index) => (
              <div key={index} className="grid grid-cols-3 text-sm py-2 border-b border-gray-100 items-center hover:bg-gray-50 rounded px-2 transition-colors duration-150">
                <div className="font-medium text-gray-900">{smp.name}</div>
                <div className={`font-semibold ${smp.score < 60 ? 'text-red-600' : 'text-yellow-600'}`}>
                  {smp.score}
                </div>
                <div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    smp.training === 'Required' 
                      ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' 
                      : 'bg-green-100 text-green-800 border border-green-200'
                  }`}>
                    {smp.training}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activities Section */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Reviewer Activities</h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 py-2 hover:bg-gray-50 rounded-lg px-2 transition-colors duration-150">
                <div className="mt-0.5">{activity.icon}</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.text}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Access Requests */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Access Requests Pending</h2>
            <div className="text-center py-4">
              <div className="text-6xl font-bold text-red-500 mb-3">3</div>
              <div className="text-sm text-gray-700 space-y-1">
                <div className="flex items-center justify-between py-1 px-2 hover:bg-gray-50 rounded">
                  <span>Reviewer D - SMP Delta</span>
                  <span className="text-xs text-gray-500">2 days ago</span>
                </div>
                <div className="flex items-center justify-between py-1 px-2 hover:bg-gray-50 rounded">
                  <span>Reviewer F - SMP Iota</span>
                  <span className="text-xs text-gray-500">1 day ago</span>
                </div>
              </div>
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">System Status</h2>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm py-1">
                <CheckCircle size={16} className="text-green-500" />
                <span className="text-gray-700">Files Synced from Cloud: 1,204</span>
              </div>
              <div className="flex items-center gap-2 text-sm py-1">
                <CheckCircle size={16} className="text-green-500" />
                <span className="text-gray-700">ISA Compliance Validation: OK</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );

  const ProfileView = () => (
    <div className="flex-1 overflow-auto bg-gray-50 p-8">
      <div className="grid grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Reviewer Activities</h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 py-2">
                <div className="mt-0.5">{activity.icon}</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.text}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Access Requests */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Access Requests Pending</h2>
            <div className="text-center py-4">
              <div className="text-6xl font-bold text-red-500 mb-3">3</div>
              <div className="text-sm text-gray-700 space-y-1">
                <div>Reviewer D - SMP Delta</div>
                <div>Reviewer F - SMP Iota</div>
              </div>
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">System Status</h2>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle size={16} className="text-green-500" />
                <span className="text-gray-700">Files Synced from Cloud: O6</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle size={16} className="text-green-500" />
                <span className="text-gray-700">ISA Compliance Validation: OK</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-500 py-6 mt-8">
        © 2025 Institute of Certified Public Accountants of Uganda
      </div>
    </div>
  );

  return (
    <div className="h-screen bg-gray-100">
      {/* Main Content */}
      {activeView === 'dashboard' ? <DashboardView /> : <ProfileView />}
    </div>
  );
};

export default AuditDashboard;