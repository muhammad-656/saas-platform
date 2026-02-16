import { useNavigate } from 'react-router-dom';
import { 
  Briefcase, 
  Users, 
  Layers, 
  TrendingUp, 
  Calendar,
  Plus,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Clock,
  CheckCircle,
  AlertCircle,
  UserPlus,
  Settings,
  Activity,
  BarChart3,
  PieChart,
  Target,
  Zap
} from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();

  // Enhanced mock data
  const stats = {
    totalWorkspaces: 5,
    activeWorkspaces: 4,
    totalMembers: 16,
    totalApps: 11,
    recentActivity: 23,
    growthRate: 12.5,
  };

  const recentWorkspaces = [
    {
      id: '1',
      name: 'Marketing Team',
      description: 'Marketing campaigns and content strategy',
      members: 4,
      apps: 3,
      lastActivity: '2 hours ago',
      status: 'active',
      progress: 75,
      trend: 'up',
    },
    {
      id: '2',
      name: 'Product Development',
      description: 'Product roadmap and feature development',
      members: 6,
      apps: 4,
      lastActivity: '5 hours ago',
      status: 'active',
      progress: 60,
      trend: 'up',
    },
    {
      id: '3',
      name: 'Sales Pipeline',
      description: 'Sales tracking, CRM, and customer management',
      members: 3,
      apps: 2,
      lastActivity: '1 day ago',
      status: 'active',
      progress: 45,
      trend: 'down',
    },
  ];

  const quickActions = [
    { 
      title: 'Create Workspace', 
      description: 'Set up a new workspace for your team',
      icon: Briefcase, 
      action: () => navigate('/workspaces'),
      color: 'from-purple-500 to-pink-500'
    },
    { 
      title: 'Invite Members', 
      description: 'Add team members to your workspace',
      icon: UserPlus, 
      action: () => navigate('/workspace/1/members'),
      color: 'from-green-500 to-green-600'
    },
    { 
      title: 'Create App', 
      description: 'Build a new application in your workspace',
      icon: Layers, 
      action: () => navigate('/workspace/1/apps'),
      color: 'from-purple-500 to-purple-600'
    },
    { 
      title: 'View Analytics', 
      description: 'Check your workspace performance metrics',
      icon: BarChart3, 
      action: () => console.log('Navigate to analytics'),
      color: 'from-orange-500 to-orange-600'
    },
  ];

  const recentActivity = [
    {
      id: '1',
      type: 'workspace_created',
      message: 'New workspace "Design Team" created',
      user: 'Sarah Wilson',
      time: '10 minutes ago',
      icon: Briefcase,
      color: 'text-blue-600',
    },
    {
      id: '2',
      type: 'member_added',
      message: 'Mike Johnson joined Marketing Team',
      user: 'John Doe',
      time: '1 hour ago',
      icon: UserPlus,
      color: 'text-green-600',
    },
    {
      id: '3',
      type: 'app_deployed',
      message: 'Campaign Manager v1.2.0 deployed',
      user: 'Emily Chen',
      time: '2 hours ago',
      icon: Zap,
      color: 'text-purple-600',
    },
    {
      id: '4',
      type: 'settings_updated',
      message: 'Workspace settings updated',
      user: 'David Kim',
      time: '3 hours ago',
      icon: Settings,
      color: 'text-gray-600',
    },
    {
      id: '5',
      type: 'member_removed',
      message: 'Alex Brown removed from Sales Operations',
      user: 'John Doe',
      time: '5 hours ago',
      icon: Users,
      color: 'text-red-600',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your workspaces.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="btn btn-outline">
            <Calendar className="h-4 w-4 mr-2" />
            Last 30 Days
          </button>
          <button className="btn btn-primary">
            <Plus className="h-4 w-4 mr-2" />
            New Workspace
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-700">Total Workspaces</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalWorkspaces}</p>
              <div className="flex items-center mt-2 text-sm">
                <ArrowUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-green-600 font-medium">+2 this week</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="success-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700">Active Workspaces</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.activeWorkspaces}</p>
              <div className="flex items-center mt-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-green-600 font-medium">80% active rate</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
              <Activity className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="warning-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-700">Team Members</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalMembers}</p>
              <div className="flex items-center mt-2 text-sm">
                <UserPlus className="h-4 w-4 text-yellow-600 mr-1" />
                <span className="text-yellow-600 font-medium">+3 new members</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
              <Users className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="danger-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-700">Total Applications</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalApps}</p>
              <div className="flex items-center mt-2 text-sm">
                <TrendingUp className="h-4 w-4 text-red-500 mr-1" />
                <span className="text-red-600 font-medium">+{stats.growthRate}% growth</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
              <Layers className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const ActionIcon = action.icon;
            return (
              <button
                key={action.title}
                onClick={action.action}
                className="feature-card group"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <ActionIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{action.title}</h3>
                <p className="text-sm text-gray-600">{action.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Workspaces and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Workspaces */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Workspaces</h2>
            <button className="btn btn-ghost text-sm">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentWorkspaces.map((workspace) => (
              <div key={workspace.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200 cursor-pointer group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {workspace.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{workspace.description}</p>
                  </div>
                  <button className="btn btn-ghost p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {workspace.members}
                    </div>
                    <div className="flex items-center">
                      <Layers className="h-4 w-4 mr-1" />
                      {workspace.apps}
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {workspace.lastActivity}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium">{workspace.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${workspace.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
            <div className="flex items-center text-sm text-gray-500">
              <Activity className="h-4 w-4 mr-1" />
              {stats.recentActivity} activities
            </div>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity) => {
              const ActivityIcon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-150">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activity.color} bg-opacity-10`}>
                    <ActivityIcon className={`h-4 w-4 ${activity.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <div className="flex items-center mt-1 text-xs text-gray-500">
                      <span>{activity.user}</span>
                      <span className="mx-2">•</span>
                      <span>{activity.time}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="card p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Performance Overview</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="relative inline-flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border-8 border-gray-200"></div>
              <div className="absolute w-32 h-32 rounded-full border-8 border-blue-500 border-t-transparent animate-spin"></div>
              <div className="absolute">
                <PieChart className="h-8 w-8 text-blue-500" />
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 mt-4">Workspace Distribution</h3>
            <p className="text-sm text-gray-600 mt-1">5 active workspaces</p>
          </div>
          
          <div className="text-center">
            <div className="relative inline-flex items-center justify-center">
              <BarChart3 className="h-16 w-16 text-green-500" />
            </div>
            <h3 className="font-semibold text-gray-900 mt-4">Growth Rate</h3>
            <p className="text-2xl font-bold text-green-600 mt-2">+{stats.growthRate}%</p>
            <p className="text-sm text-gray-600 mt-1">Compared to last month</p>
          </div>
          
          <div className="text-center">
            <div className="relative inline-flex items-center justify-center">
              <Target className="h-16 w-16 text-purple-500" />
            </div>
            <h3 className="font-semibold text-gray-900 mt-4">Goal Completion</h3>
            <p className="text-2xl font-bold text-purple-600 mt-2">87%</p>
            <p className="text-sm text-gray-600 mt-1">Monthly target achieved</p>
          </div>
        </div>
      </div>
    </div>
  );
}
