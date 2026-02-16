import { useParams, useNavigate } from 'react-router-dom';
import { Plus, Layers, Settings, History, Search, Filter, MoreVertical, Code, Database, Globe, Zap } from 'lucide-react';
import { useState } from 'react';

export default function AppList() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [newApp, setNewApp] = useState({ name: '', description: '', slug: '', category: 'web' });

  // Enhanced mock app data
  const mockApps = [
    {
      id: '1',
      name: 'Campaign Manager',
      description: 'Comprehensive marketing campaign management tool with analytics, scheduling, and team collaboration features',
      slug: 'campaign-manager',
      category: 'marketing',
      versions: [
        { id: 'v1', name: 'v1.0.0', createdAt: '2024-01-15', description: 'Initial release' },
        { id: 'v2', name: 'v1.1.0', createdAt: '2024-01-18', description: 'Added analytics dashboard' },
        { id: 'v3', name: 'v1.2.0', createdAt: '2024-01-20', description: 'Improved campaign scheduling' },
      ],
      createdAt: '2024-01-15',
      updatedAt: '2024-01-20',
      status: 'active',
      icon: Globe,
      color: 'bg-blue-500',
      tags: ['marketing', 'analytics', 'scheduling'],
      config: { features: ['analytics', 'automation', 'collaboration'] },
    },
    {
      id: '2',
      name: 'Content Calendar',
      description: 'Content planning and scheduling platform with editorial calendar, content approval workflows, and publishing automation',
      slug: 'content-calendar',
      category: 'content',
      versions: [
        { id: 'v1', name: 'v1.0.0', createdAt: '2024-01-10', description: 'Basic calendar functionality' },
        { id: 'v2', name: 'v1.0.1', createdAt: '2024-01-12', description: 'Bug fixes and improvements' },
      ],
      createdAt: '2024-01-10',
      updatedAt: '2024-01-18',
      status: 'active',
      icon: Zap,
      color: 'bg-green-500',
      tags: ['content', 'calendar', 'publishing'],
      config: { features: ['calendar', 'workflows', 'automation'] },
    },
    {
      id: '3',
      name: 'Feature Tracker',
      description: 'Product development tracking system with feature requests, bug tracking, sprint planning, and release management',
      slug: 'feature-tracker',
      category: 'development',
      versions: [
        { id: 'v1', name: 'v2.0.0', createdAt: '2024-01-05', description: 'Major redesign' },
        { id: 'v2', name: 'v2.1.0', createdAt: '2024-01-08', description: 'Enhanced reporting' },
        { id: 'v3', name: 'v2.2.0', createdAt: '2024-01-15', description: 'API improvements' },
        { id: 'v4', name: 'v2.3.0', createdAt: '2024-01-19', description: 'Performance optimizations' },
      ],
      createdAt: '2024-01-05',
      updatedAt: '2024-01-19',
      status: 'active',
      icon: Code,
      color: 'bg-purple-500',
      tags: ['development', 'tracking', 'agile'],
      config: { features: ['tracking', 'reporting', 'api'] },
    },
    {
      id: '4',
      name: 'Roadmap Planner',
      description: 'Strategic product roadmap planning tool with timeline visualization, milestone tracking, and stakeholder collaboration',
      slug: 'roadmap-planner',
      category: 'planning',
      versions: [
        { id: 'v1', name: 'v1.0.0', createdAt: '2024-01-12', description: 'Initial release' },
        { id: 'v2', name: 'v1.1.0', createdAt: '2024-01-17', description: 'Enhanced visualization' },
      ],
      createdAt: '2024-01-12',
      updatedAt: '2024-01-17',
      status: 'active',
      icon: Database,
      color: 'bg-orange-500',
      tags: ['planning', 'roadmap', 'strategy'],
      config: { features: ['visualization', 'collaboration', 'export'] },
    },
    {
      id: '5',
      name: 'Bug Tracker',
      description: 'Comprehensive bug tracking and issue management system with automated testing integration and detailed reporting',
      slug: 'bug-tracker',
      category: 'development',
      versions: [
        { id: 'v1', name: 'v3.0.0', createdAt: '2024-01-08', description: 'Complete rewrite' },
        { id: 'v2', name: 'v3.1.0', createdAt: '2024-01-14', description: 'Enhanced filtering' },
        { id: 'v3', name: 'v3.2.0', createdAt: '2024-01-20', description: 'Integration improvements' },
      ],
      createdAt: '2024-01-08',
      updatedAt: '2024-01-20',
      status: 'active',
      icon: Code,
      color: 'bg-red-500',
      tags: ['development', 'testing', 'quality'],
      config: { features: ['tracking', 'automation', 'reporting'] },
    },
    {
      id: '6',
      name: 'CRM System',
      description: 'Customer relationship management platform with contact management, sales pipeline tracking, and communication tools',
      slug: 'crm-system',
      category: 'sales',
      versions: [
        { id: 'v1', name: 'v1.5.0', createdAt: '2024-01-06', description: 'Enhanced reporting' },
        { id: 'v2', name: 'v1.6.0', createdAt: '2024-01-16', description: 'Mobile app integration' },
      ],
      createdAt: '2024-01-06',
      updatedAt: '2024-01-16',
      status: 'active',
      icon: Globe,
      color: 'bg-teal-500',
      tags: ['sales', 'crm', 'communication'],
      config: { features: ['contact-management', 'pipeline', 'integration'] },
    },
  ];

  const categoryIcons = {
    marketing: Globe,
    content: Zap,
    development: Code,
    planning: Database,
    sales: Globe,
  };

  const handleCreateApp = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Creating app:', newApp);
    setShowCreateModal(false);
    setNewApp({ name: '', description: '', slug: '', category: 'web' });
    // Navigate to the new app (in real app, this would be the actual ID)
    navigate(`/workspace/${workspaceId}/app/new-app`);
  };

  const handleAppClick = (app: any) => {
    navigate(`/workspace/${workspaceId}/app/${app.id}`);
  };

  // Filter apps based on search and category
  const filteredApps = mockApps.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = filterCategory === 'all' || app.category === filterCategory;
    
    return matchesSearch && matchesCategory;
  });

  const stats = {
    total: mockApps.length,
    active: mockApps.filter(app => app.status === 'active').length,
    totalVersions: mockApps.reduce((acc, app) => acc + app.versions.length, 0),
    categories: [...new Set(mockApps.map(app => app.category))].length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Apps</h1>
          <p className="text-gray-600">Manage your applications and their configurations</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn btn-primary"
        >
          <Plus className="h-4 w-4 mr-2" />
          New App
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center">
            <Layers className="h-8 w-8 text-blue-500 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Apps</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <div>
              <p className="text-sm text-gray-600">Active</p>
              <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center">
            <History className="h-8 w-8 text-purple-500 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Versions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalVersions}</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center">
            <Database className="h-8 w-8 text-orange-500 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Categories</p>
              <p className="text-2xl font-bold text-gray-900">{stats.categories}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search apps..."
            className="input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-gray-400" />
          <select
            className="input"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="marketing">Marketing</option>
            <option value="content">Content</option>
            <option value="development">Development</option>
            <option value="planning">Planning</option>
            <option value="sales">Sales</option>
          </select>
        </div>
      </div>

      {/* Apps Grid */}
      {filteredApps.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApps.map((app) => {
            const AppIcon = app.icon;
            return (
              <div
                key={app.id}
                className="card p-6 hover:shadow-md transition-shadow cursor-pointer group"
                onClick={() => handleAppClick(app)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`${app.color} p-3 rounded-lg`}>
                    <AppIcon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/workspace/${workspaceId}/app/${app.id}/versions`);
                      }}
                      className="text-gray-400 hover:text-gray-600"
                      title="View Versions"
                    >
                      <History className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/workspace/${workspaceId}/app/${app.id}/settings`);
                      }}
                      className="text-gray-400 hover:text-gray-600"
                      title="Settings"
                    >
                      <Settings className="h-4 w-4" />
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{app.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{app.description}</p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {app.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                  {app.tags.length > 3 && (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      +{app.tags.length - 3}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {app.category}
                  </span>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                    {app.versions?.length || 0} versions
                  </span>
                </div>

                {/* Recent Versions */}
                <div className="border-t border-gray-100 pt-3">
                  <p className="text-xs text-gray-500 mb-2">Recent Versions:</p>
                  <div className="space-y-1">
                    {app.versions.slice(-2).map((version) => (
                      <div key={version.id} className="flex items-center justify-between text-xs">
                        <span className="text-gray-600">{version.name}</span>
                        <span className="text-gray-400">
                          {new Date(version.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <Layers className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm || filterCategory !== 'all' ? 'No apps found' : 'No apps yet'}
          </h3>
          <p className="text-gray-600 mb-6">
            {searchTerm || filterCategory !== 'all' 
              ? 'Try adjusting your search or filters' 
              : 'Create your first app to get started'
            }
          </p>
          {!searchTerm && filterCategory === 'all' && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn btn-primary"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create App
            </button>
          )}
        </div>
      )}

      {/* Create App Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create New App</h2>
            <form onSubmit={handleCreateApp}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    App Name
                  </label>
                  <input
                    type="text"
                    required
                    className="input"
                    value={newApp.name}
                    onChange={(e) => setNewApp({ ...newApp, name: e.target.value })}
                    placeholder="My App"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description (optional)
                  </label>
                  <textarea
                    className="input"
                    rows={3}
                    value={newApp.description}
                    onChange={(e) => setNewApp({ ...newApp, description: e.target.value })}
                    placeholder="Describe your app..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Slug
                  </label>
                  <input
                    type="text"
                    required
                    className="input"
                    value={newApp.slug}
                    onChange={(e) => setNewApp({ ...newApp, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                    placeholder="my-app"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select
                    className="input"
                    value={newApp.category}
                    onChange={(e) => setNewApp({ ...newApp, category: e.target.value })}
                  >
                    <option value="marketing">Marketing</option>
                    <option value="content">Content</option>
                    <option value="development">Development</option>
                    <option value="planning">Planning</option>
                    <option value="sales">Sales</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Create App
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
