import { useNavigate } from 'react-router-dom';
import { Plus, FolderOpen, Users, Settings, Search, Filter, MoreVertical } from 'lucide-react';
import { useState } from 'react';

export default function WorkspaceList() {
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [newWorkspace, setNewWorkspace] = useState({ name: '', description: '', slug: '' });

  // Enhanced mock data
  const mockWorkspaces = [
    {
      id: '1',
      name: 'Marketing Team',
      description: 'Marketing campaigns, content strategy, and brand management initiatives',
      slug: 'marketing-team',
      members: [
        { id: '1', name: 'John Doe', email: 'john@example.com', role: 'owner', avatar: null },
        { id: '2', name: 'Sarah Wilson', email: 'sarah@example.com', role: 'admin', avatar: null },
        { id: '3', name: 'Mike Johnson', email: 'mike@example.com', role: 'editor', avatar: null },
        { id: '4', name: 'Emily Brown', email: 'emily@example.com', role: 'viewer', avatar: null },
      ],
      apps: [
        { id: '1', name: 'Campaign Manager', versions: 12 },
        { id: '2', name: 'Content Calendar', versions: 8 },
      ],
      createdAt: '2024-01-15',
      updatedAt: '2024-01-20',
      status: 'active',
      tags: ['marketing', 'content', 'campaigns'],
    },
    {
      id: '2',
      name: 'Product Development',
      description: 'Product features, roadmap planning, development sprints, and bug tracking',
      slug: 'product-dev',
      members: [
        { id: '1', name: 'John Doe', email: 'john@example.com', role: 'owner', avatar: null },
        { id: '5', name: 'Jane Smith', email: 'jane@example.com', role: 'admin', avatar: null },
        { id: '6', name: 'Tom Brown', email: 'tom@example.com', role: 'editor', avatar: null },
        { id: '7', name: 'Lisa Chen', email: 'lisa@example.com', role: 'editor', avatar: null },
        { id: '8', name: 'David Kim', email: 'david@example.com', role: 'viewer', avatar: null },
        { id: '9', name: 'Anna Lee', email: 'anna@example.com', role: 'viewer', avatar: null },
      ],
      apps: [
        { id: '3', name: 'Feature Tracker', versions: 24 },
        { id: '4', name: 'Roadmap Planner', versions: 15 },
        { id: '5', name: 'Bug Tracker', versions: 31 },
      ],
      createdAt: '2024-01-10',
      updatedAt: '2024-01-19',
      status: 'active',
      tags: ['product', 'development', 'roadmap'],
    },
    {
      id: '3',
      name: 'Sales Pipeline',
      description: 'Sales tracking, CRM management, lead generation, and customer relationships',
      slug: 'sales-pipeline',
      members: [
        { id: '1', name: 'John Doe', email: 'john@example.com', role: 'owner', avatar: null },
        { id: '10', name: 'Alex Turner', email: 'alex@example.com', role: 'admin', avatar: null },
        { id: '11', name: 'Maria Garcia', email: 'maria@example.com', role: 'editor', avatar: null },
      ],
      apps: [
        { id: '6', name: 'CRM System', versions: 18 },
        { id: '7', name: 'Lead Generator', versions: 9 },
      ],
      createdAt: '2024-01-05',
      updatedAt: '2024-01-16',
      status: 'active',
      tags: ['sales', 'crm', 'leads'],
    },
    {
      id: '4',
      name: 'HR Operations',
      description: 'Employee management, HR processes, onboarding, and performance tracking',
      slug: 'hr-operations',
      members: [
        { id: '12', name: 'Emma Davis', email: 'emma@example.com', role: 'owner', avatar: null },
        { id: '13', name: 'Chris Martin', email: 'chris@example.com', role: 'admin', avatar: null },
        { id: '14', name: 'Sophie Wilson', email: 'sophie@example.com', role: 'editor', avatar: null },
      ],
      apps: [
        { id: '8', name: 'Employee Directory', versions: 6 },
        { id: '9', name: 'Performance Tracker', versions: 4 },
      ],
      createdAt: '2024-01-08',
      updatedAt: '2024-01-14',
      status: 'inactive',
      tags: ['hr', 'employees', 'performance'],
    },
    {
      id: '5',
      name: 'Finance Team',
      description: 'Budget management, financial reporting, expense tracking, and invoicing',
      slug: 'finance-team',
      members: [
        { id: '15', name: 'Robert Johnson', email: 'robert@example.com', role: 'owner', avatar: null },
        { id: '16', name: 'Nancy White', email: 'nancy@example.com', role: 'admin', avatar: null },
      ],
      apps: [
        { id: '10', name: 'Budget Planner', versions: 11 },
        { id: '11', name: 'Expense Tracker', versions: 7 },
      ],
      createdAt: '2024-01-12',
      updatedAt: '2024-01-18',
      status: 'active',
      tags: ['finance', 'budget', 'expenses'],
    },
  ];

  const handleCreateWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate workspace creation
    console.log('Creating workspace:', newWorkspace);
    setShowCreateModal(false);
    setNewWorkspace({ name: '', description: '', slug: '' });
    // Navigate to the new workspace (in real app, this would be the actual ID)
    navigate('/workspace/new-workspace');
  };

  // Filter workspaces based on search and status
  const filteredWorkspaces = mockWorkspaces.filter(workspace => {
    const matchesSearch = workspace.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workspace.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workspace.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = filterStatus === 'all' || workspace.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Workspaces</h1>
          <p className="text-gray-600">Manage your workspaces and collaborate with your team</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn btn-primary"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Workspace
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search workspaces..."
            className="input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-gray-400" />
          <select
            className="input"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Workspaces</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Workspaces Grid */}
      {filteredWorkspaces.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkspaces.map((workspace) => (
            <div
              key={workspace.id}
              className="card p-6 hover:shadow-md transition-shadow cursor-pointer group"
              onClick={() => navigate(`/workspace/${workspace.id}`)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <FolderOpen className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/workspace/${workspace.id}/settings`);
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <Settings className="h-4 w-4" />
                  </button>
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{workspace.name}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{workspace.description}</p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {workspace.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
                {workspace.tags.length > 3 && (
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    +{workspace.tags.length - 3}
                  </span>
                )}
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {workspace.members?.length || 0} members
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {workspace.apps?.length || 0} apps
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    workspace.status === 'active' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {workspace.status}
                  </span>
                </div>
              </div>
              
              {/* Member avatars */}
              <div className="flex items-center mt-4 -space-x-2">
                {workspace.members.slice(0, 4).map((member) => (
                  <div
                    key={member.id}
                    className="w-8 h-8 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center"
                    title={member.name}
                  >
                    <span className="text-xs font-medium text-gray-600">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                ))}
                {workspace.members.length > 4 && (
                  <div className="w-8 h-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-xs font-medium text-gray-600">
                      +{workspace.members.length - 4}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <FolderOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm || filterStatus !== 'all' ? 'No workspaces found' : 'No workspaces yet'}
          </h3>
          <p className="text-gray-600 mb-6">
            {searchTerm || filterStatus !== 'all' 
              ? 'Try adjusting your search or filters' 
              : 'Create your first workspace to get started'
            }
          </p>
          {!searchTerm && filterStatus === 'all' && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn btn-primary"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Workspace
            </button>
          )}
        </div>
      )}

      {/* Create Workspace Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create New Workspace</h2>
            <form onSubmit={handleCreateWorkspace}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Workspace Name
                  </label>
                  <input
                    type="text"
                    required
                    className="input"
                    value={newWorkspace.name}
                    onChange={(e) => setNewWorkspace({ ...newWorkspace, name: e.target.value })}
                    placeholder="My Workspace"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description (optional)
                  </label>
                  <textarea
                    className="input"
                    rows={3}
                    value={newWorkspace.description}
                    onChange={(e) => setNewWorkspace({ ...newWorkspace, description: e.target.value })}
                    placeholder="Describe your workspace..."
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
                    value={newWorkspace.slug}
                    onChange={(e) => setNewWorkspace({ ...newWorkspace, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                    placeholder="my-workspace"
                  />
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
                  Create Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
