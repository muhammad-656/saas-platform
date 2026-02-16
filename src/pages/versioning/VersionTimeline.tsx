import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Plus, RotateCcw, GitBranch, Eye, ArrowLeft, Search, Filter, MoreVertical, Clock, User, Tag, CheckCircle, AlertCircle } from 'lucide-react';

export default function VersionTimeline() {
  const { workspaceId, appId } = useParams<{ workspaceId: string; appId: string }>();
  const navigate = useNavigate();
  const [selectedVersions, setSelectedVersions] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [newVersion, setNewVersion] = useState({ version: '', description: '', type: 'minor' });

  // Enhanced mock version data
  const mockApp = {
    id: appId || '1',
    name: 'Campaign Manager',
    description: 'Comprehensive marketing campaign management tool',
    slug: 'campaign-manager',
    currentVersion: 'v1.2.0',
  };

  const mockVersions = [
    {
      id: 'v1',
      version: 'v1.2.0',
      description: 'Improved campaign scheduling with drag-and-drop interface and enhanced analytics dashboard',
      type: 'minor',
      status: 'current',
      createdAt: '2024-01-20T10:30:00Z',
      createdBy: 'Sarah Wilson',
      changes: [
        { type: 'feature', description: 'Drag-and-drop campaign scheduling' },
        { type: 'feature', description: 'Enhanced analytics dashboard' },
        { type: 'improvement', description: 'Performance optimizations' },
        { type: 'fix', description: 'Fixed timezone handling issues' },
      ],
      config: { features: ['scheduling', 'analytics', 'automation'] },
      tags: ['feature', 'ui', 'performance'],
      downloads: 145,
      rollbackAvailable: true,
    },
    {
      id: 'v2',
      version: 'v1.1.0',
      description: 'Added comprehensive analytics dashboard with real-time data visualization and custom reporting',
      type: 'minor',
      status: 'previous',
      createdAt: '2024-01-18T14:15:00Z',
      createdBy: 'John Doe',
      changes: [
        { type: 'feature', description: 'Real-time analytics dashboard' },
        { type: 'feature', description: 'Custom report builder' },
        { type: 'improvement', description: 'Better data export options' },
      ],
      config: { features: ['analytics', 'reporting', 'export'] },
      tags: ['feature', 'analytics', 'reporting'],
      downloads: 98,
      rollbackAvailable: true,
    },
    {
      id: 'v3',
      version: 'v1.0.1',
      description: 'Bug fixes and performance improvements based on user feedback from initial release',
      type: 'patch',
      status: 'previous',
      createdAt: '2024-01-12T09:45:00Z',
      createdBy: 'Mike Johnson',
      changes: [
        { type: 'fix', description: 'Fixed memory leak in campaign processing' },
        { type: 'fix', description: 'Resolved UI rendering issues on Safari' },
        { type: 'improvement', description: 'Optimized database queries' },
      ],
      config: { features: ['campaigns', 'ui'] },
      tags: ['fix', 'performance', 'compatibility'],
      downloads: 67,
      rollbackAvailable: true,
    },
    {
      id: 'v4',
      version: 'v1.0.0',
      description: 'Initial release with core campaign management functionality and basic analytics',
      type: 'major',
      status: 'previous',
      createdAt: '2024-01-15T16:00:00Z',
      createdBy: 'John Doe',
      changes: [
        { type: 'feature', description: 'Core campaign management' },
        { type: 'feature', description: 'Basic analytics dashboard' },
        { type: 'feature', description: 'User authentication system' },
        { type: 'feature', description: 'Email notification system' },
      ],
      config: { features: ['campaigns', 'analytics', 'auth', 'notifications'] },
      tags: ['release', 'feature', 'initial'],
      downloads: 234,
      rollbackAvailable: true,
    },
  ];

  const handleCreateVersion = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Creating version:', newVersion);
    setShowCreateModal(false);
    setNewVersion({ version: '', description: '', type: 'minor' });
  };

  const handleRestoreVersion = (version: any) => {
    console.log('Restoring version:', version.version);
  };

  const handleCompareVersions = () => {
    if (selectedVersions.length === 2) {
      setShowCompareModal(true);
    }
  };

  const handleSelectVersion = (versionId: string) => {
    setSelectedVersions(prev => 
      prev.includes(versionId) 
        ? prev.filter(id => id !== versionId)
        : [...prev, versionId].slice(-2)
    );
  };

  // Filter versions based on search and type
  const filteredVersions = mockVersions.filter(version => {
    const matchesSearch = version.version.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         version.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         version.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = filterType === 'all' || version.type === filterType;
    
    return matchesSearch && matchesType;
  });

  const stats = {
    total: mockVersions.length,
    current: mockVersions.filter(v => v.status === 'current').length,
    downloads: mockVersions.reduce((acc, v) => acc + v.downloads, 0),
    changes: mockVersions.reduce((acc, v) => acc + v.changes.length, 0),
  };

  const typeColors = {
    major: 'bg-purple-100 text-purple-700',
    minor: 'bg-blue-100 text-blue-700',
    patch: 'bg-green-100 text-green-700',
  };

  const statusIcons = {
    current: CheckCircle,
    previous: Clock,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate(`/workspace/${workspaceId}/apps`)}
            className="text-gray-400 hover:text-gray-600"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Version Timeline</h1>
            <p className="text-gray-600">
              {mockApp.name} - {mockApp.currentVersion}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          {selectedVersions.length === 2 && (
            <button
              onClick={handleCompareVersions}
              className="btn btn-outline"
            >
              <GitBranch className="h-4 w-4 mr-2" />
              Compare Selected
            </button>
          )}
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn btn-primary"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Version
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center">
            <GitBranch className="h-8 w-8 text-blue-500 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Versions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center">
            <CheckCircle className="h-8 w-8 text-green-500 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Current</p>
              <p className="text-2xl font-bold text-gray-900">{stats.current}</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center">
            <Eye className="h-8 w-8 text-purple-500 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Downloads</p>
              <p className="text-2xl font-bold text-gray-900">{stats.downloads}</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center">
            <AlertCircle className="h-8 w-8 text-orange-500 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Changes</p>
              <p className="text-2xl font-bold text-gray-900">{stats.changes}</p>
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
            placeholder="Search versions..."
            className="input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-gray-400" />
          <select
            className="input"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="major">Major</option>
            <option value="minor">Minor</option>
            <option value="patch">Patch</option>
          </select>
        </div>
      </div>

      {/* Version Timeline */}
      <div className="space-y-4">
        {filteredVersions.map((version, index) => {
          const StatusIcon = statusIcons[version.status as keyof typeof statusIcons];
          const isLast = index === filteredVersions.length - 1;
          
          return (
            <div key={version.id} className="card p-6">
              <div className="flex items-start space-x-4">
                {/* Timeline */}
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    version.status === 'current' 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    <StatusIcon className="h-5 w-5" />
                  </div>
                  {!isLast && <div className="w-0.5 h-16 bg-gray-200 mt-2"></div>}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{version.version}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full ${typeColors[version.type as keyof typeof typeColors]}`}>
                          {version.type}
                        </span>
                        {version.status === 'current' && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 mb-3">{version.description}</p>
                      
                      {/* Metadata */}
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          {version.createdBy}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {new Date(version.createdAt).toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {version.downloads} downloads
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-4">
                        {version.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                          >
                            <Tag className="h-3 w-3 inline mr-1" />
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Changes */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Changes:</h4>
                        <div className="space-y-2">
                          {version.changes.map((change, idx) => (
                            <div key={idx} className="flex items-center space-x-2 text-sm">
                              <span className={`w-2 h-2 rounded-full ${
                                change.type === 'feature' ? 'bg-blue-500' :
                                change.type === 'fix' ? 'bg-red-500' :
                                change.type === 'improvement' ? 'bg-green-500' :
                                'bg-gray-500'
                              }`}></span>
                              <span className="text-gray-600">{change.description}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2 ml-4">
                      <input
                        type="checkbox"
                        checked={selectedVersions.includes(version.id)}
                        onChange={() => handleSelectVersion(version.id)}
                        className="rounded border-gray-300"
                      />
                      {version.rollbackAvailable && version.status !== 'current' && (
                        <button
                          onClick={() => handleRestoreVersion(version)}
                          className="text-blue-600 hover:text-blue-700 text-sm"
                        >
                          <RotateCcw className="h-4 w-4 mr-1" />
                          Restore
                        </button>
                      )}
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Version Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create New Version</h2>
            <form onSubmit={handleCreateVersion}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Version Number
                  </label>
                  <input
                    type="text"
                    required
                    className="input"
                    value={newVersion.version}
                    onChange={(e) => setNewVersion({ ...newVersion, version: e.target.value })}
                    placeholder="v1.3.0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    className="input"
                    rows={3}
                    value={newVersion.description}
                    onChange={(e) => setNewVersion({ ...newVersion, description: e.target.value })}
                    placeholder="Describe the changes in this version..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type
                  </label>
                  <select
                    className="input"
                    value={newVersion.type}
                    onChange={(e) => setNewVersion({ ...newVersion, type: e.target.value })}
                  >
                    <option value="major">Major</option>
                    <option value="minor">Minor</option>
                    <option value="patch">Patch</option>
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
                  Create Version
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Compare Modal */}
      {showCompareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Compare Versions</h2>
            <div className="space-y-4">
              {selectedVersions.map((versionId) => {
                const version = mockVersions.find(v => v.id === versionId);
                return version ? (
                  <div key={versionId} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900">{version.version}</h3>
                    <p className="text-sm text-gray-600">{version.description}</p>
                    <p className="text-xs text-gray-500 mt-1">{new Date(version.createdAt).toLocaleDateString()}</p>
                  </div>
                ) : null;
              })}
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowCompareModal(false)}
                className="btn btn-outline"
              >
                Close
              </button>
              <button className="btn btn-primary">
                View Detailed Comparison
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
