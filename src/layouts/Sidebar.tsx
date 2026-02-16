import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Briefcase, 
  Users, 
  Settings, 
  Layers, 
  GitBranch, 
  Menu, 
  X,
  LogOut,
  ChevronDown,
  UserCircle,
  Bell,
  Search,
  Sparkles,
  Zap,
  Target,
  BarChart3,
  PieChart,
  TrendingUp,
  Star,
  Heart,
  MessageSquare,
  Calendar,
  FileText,
  Shield,
  Database,
  Globe,
  Palette
} from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(3);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    console.log('Logging out...');
    // In a real app, this would handle logout logic
  };

  const navigation = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: Home,
      current: false,
      color: 'from-purple-500 to-pink-500',
      badge: null,
    },
    {
      name: 'Analytics',
      href: '/analytics',
      icon: BarChart3,
      current: false,
      color: 'from-blue-500 to-cyan-500',
      badge: 'New',
    },
    {
      name: 'Workspaces',
      href: '/workspaces',
      icon: Briefcase,
      current: false,
      color: 'from-green-500 to-emerald-500',
      badge: null,
    },
  ];

  const workspaceNavigation = [
    {
      name: 'Apps',
      href: '/workspace/1/apps',
      icon: Layers,
      current: false,
      color: 'from-orange-500 to-red-500',
      badge: '6',
    },
    {
      name: 'Members',
      href: '/workspace/1/members',
      icon: Users,
      current: false,
      color: 'from-indigo-500 to-purple-500',
      badge: '16',
    },
    {
      name: 'Settings',
      href: '/workspace/1/settings',
      icon: Settings,
      current: false,
      color: 'from-gray-500 to-slate-500',
      badge: null,
    },
  ];

  const appNavigation = [
    {
      name: 'Versions',
      href: '/workspace/1/app/1/versions',
      icon: GitBranch,
      current: false,
      color: 'from-teal-500 to-green-500',
      badge: '4',
    },
  ];

  const quickActions = [
    {
      name: 'Quick Create',
      icon: Sparkles,
      action: () => console.log('Quick create'),
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Reports',
      icon: FileText,
      action: () => console.log('View reports'),
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Messages',
      icon: MessageSquare,
      action: () => console.log('View messages'),
      color: 'from-green-500 to-emerald-500',
      badge: 5,
    },
  ];

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="btn btn-ghost p-3 rounded-2xl glass-effect floating"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Notification bell */}
      <div className="lg:hidden fixed top-4 right-4 z-50">
        <button className="btn btn-ghost p-3 rounded-2xl glass-effect relative">
          <Bell className="h-6 w-6" />
          {notifications > 0 && (
            <span className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
              {notifications}
            </span>
          )}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-40 w-72 bg-gradient-to-b from-purple-50 via-pink-50 to-blue-50 border-r border-purple-200/50 shadow-2xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${isCollapsed ? 'w-20' : 'w-72'}
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo and Header */}
          <div className="flex items-center justify-between p-6 border-b border-purple-200/50">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg pulse-glow">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              {!isCollapsed && (
                <div>
                  <h1 className="text-xl font-bold gradient-text neon-text">SaaS Platform</h1>
                  <p className="text-xs text-purple-600 font-medium">Workspace Management</p>
                </div>
              )}
            </div>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex btn btn-ghost p-2 rounded-xl"
            >
              <ChevronDown className={`h-5 w-5 transform transition-transform ${isCollapsed ? 'rotate-90' : ''}`} />
            </button>
          </div>

          {/* User Section */}
          <div className="p-4 border-b border-purple-200/50">
            <div className="flex items-center space-x-3">
              <div className="avatar w-12 h-12 text-lg">
                <UserCircle className="h-7 w-7" />
              </div>
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-900 truncate">John Doe</p>
                  <p className="text-xs text-purple-600 truncate">john@example.com</p>
                  <div className="flex items-center mt-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                    <span className="text-xs text-green-600 font-medium">Online</span>
                  </div>
                </div>
              )}
              {!isCollapsed && (
                <div className="flex flex-col space-y-1">
                  <button className="btn btn-ghost p-1.5 rounded-lg relative">
                    <Bell className="h-4 w-4" />
                    {notifications > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {notifications}
                      </span>
                    )}
                  </button>
                  <button onClick={handleLogout} className="btn btn-ghost p-1.5 rounded-lg">
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
            {!isCollapsed && (
              <div className="mt-3 text-xs text-purple-600 text-center">
                {currentTime.toLocaleTimeString()}
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-6 overflow-y-auto">
            {/* Main Navigation */}
            <div className="sidebar-section">
              {!isCollapsed && <h3 className="sidebar-title">Main Menu</h3>}
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'nav-link-active' : ''} ${isCollapsed ? 'justify-center' : ''} relative`
                  }
                >
                  <div className={`w-8 h-8 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center mr-3 ${isCollapsed ? 'mr-0' : ''}`}>
                    <item.icon className="h-4 w-4 text-white" />
                  </div>
                  {!isCollapsed && (
                    <>
                      <span className="font-medium">{item.name}</span>
                      {item.badge && (
                        <span className="ml-auto bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {isCollapsed && item.badge && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Workspace Navigation */}
            <div className="sidebar-section">
              {!isCollapsed && <h3 className="sidebar-title">Sample Workspace</h3>}
              {workspaceNavigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'nav-link-active' : ''} ${isCollapsed ? 'justify-center' : ''} relative`
                  }
                >
                  <div className={`w-8 h-8 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center mr-3 ${isCollapsed ? 'mr-0' : ''}`}>
                    <item.icon className="h-4 w-4 text-white" />
                  </div>
                  {!isCollapsed && (
                    <>
                      <span className="font-medium">{item.name}</span>
                      {item.badge && (
                        <span className="ml-auto bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {isCollapsed && item.badge && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>

            {/* App Navigation */}
            <div className="sidebar-section">
              {!isCollapsed && <h3 className="sidebar-title">Sample App</h3>}
              {appNavigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'nav-link-active' : ''} ${isCollapsed ? 'justify-center' : ''} relative`
                  }
                >
                  <div className={`w-8 h-8 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center mr-3 ${isCollapsed ? 'mr-0' : ''}`}>
                    <item.icon className="h-4 w-4 text-white" />
                  </div>
                  {!isCollapsed && (
                    <>
                      <span className="font-medium">{item.name}</span>
                      {item.badge && (
                        <span className="ml-auto bg-gradient-to-r from-teal-500 to-green-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {isCollapsed && item.badge && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-teal-500 to-green-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Quick Actions */}
            {!isCollapsed && (
              <div className="sidebar-section">
                <h3 className="sidebar-title">Quick Actions</h3>
                {quickActions.map((action) => {
                  const ActionIcon = action.icon;
                  return (
                    <button
                      key={action.name}
                      onClick={action.action}
                      className="w-full flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100 hover:scale-105 relative overflow-hidden group"
                    >
                      <div className={`w-8 h-8 bg-gradient-to-br ${action.color} rounded-lg flex items-center justify-center mr-3`}>
                        <ActionIcon className="h-4 w-4 text-white" />
                      </div>
                      <span>{action.name}</span>
                      {action.badge && (
                        <span className="ml-auto bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                          {action.badge}
                        </span>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-700"></div>
                    </button>
                  );
                })}
              </div>
            )}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-purple-200/50">
            {!isCollapsed && (
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center space-x-2 text-xs text-purple-600">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="font-bold">Premium Plan</span>
                </div>
                <div className="text-xs text-purple-500">
                  <p>© 2024 SaaS Platform</p>
                  <p className="mt-1">Version 2.0.0</p>
                </div>
                <div className="flex justify-center space-x-2 mt-2">
                  <button className="text-purple-500 hover:text-purple-700 transition-colors">
                    <Globe className="h-4 w-4" />
                  </button>
                  <button className="text-purple-500 hover:text-purple-700 transition-colors">
                    <Palette className="h-4 w-4" />
                  </button>
                  <button className="text-purple-500 hover:text-purple-700 transition-colors">
                    <Shield className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
            {isCollapsed && (
              <div className="text-center">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mx-auto mb-2 flex items-center justify-center">
                  <Star className="h-5 w-5 text-white" />
                </div>
                <p className="text-xs text-purple-400">v2.0</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}
