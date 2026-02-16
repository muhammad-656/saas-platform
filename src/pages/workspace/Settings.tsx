import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, Bell, Shield, Globe, Database, Trash2, AlertTriangle } from 'lucide-react';

export default function Settings() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);

  // Mock workspace data
  const mockWorkspace = {
    id: workspaceId || '1',
    name: 'Marketing Team',
    description: 'Marketing campaigns, content strategy, and brand management initiatives',
    slug: 'marketing-team',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20',
    status: 'active',
    owner: {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
    },
  };

  const handleSaveSettings = async () => {
    setIsSaving(true);
    console.log('Saving settings...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    alert('Settings saved successfully!');
  };

  const handleDeleteWorkspace = () => {
    if (confirm('Are you sure you want to delete this workspace? This action cannot be undone.')) {
      console.log('Deleting workspace:', mockWorkspace.id);
      navigate('/workspaces');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600">
            {mockWorkspace.name} - Workspace Configuration
          </p>
        </div>
        <button
          onClick={() => navigate(`/workspace/${workspaceId}/apps`)}
          className="btn btn-outline"
        >
          Back to Apps
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {['general', 'integrations', 'billing', 'danger'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium border-b-2 ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      {/* Settings Content */}
      <div className="card">
        <div className="p-6">
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Workspace Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Workspace Name
                    </label>
                    <input
                      type="text"
                      className="input"
                      defaultValue={mockWorkspace.name}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      className="input"
                      rows={3}
                      defaultValue={mockWorkspace.description}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Slug
                    </label>
                    <input
                      type="text"
                      className="input"
                      defaultValue={mockWorkspace.slug}
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="email-notifications"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      defaultChecked
                    />
                    <label htmlFor="email-notifications" className="text-sm font-medium text-gray-700">
                      Email Notifications
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="push-notifications"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="push-notifications" className="text-sm font-medium text-gray-700">
                      Push Notifications
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'integrations' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Integrations</h3>
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Slack</h4>
                      <p className="text-sm text-gray-500">Connect your workspace to Slack for notifications</p>
                    </div>
                    <button className="btn btn-outline">Connect</button>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Discord</h4>
                      <p className="text-sm text-gray-500">Connect your workspace to Discord for real-time updates</p>
                    </div>
                    <button className="btn btn-outline">Connect</button>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Google</h4>
                      <p className="text-sm text-gray-500">Connect to Google services for authentication</p>
                    </div>
                    <button className="btn btn-outline">Connect</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Billing Information</h3>
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-gray-700">Current Plan</span>
                    <span className="text-sm text-gray-900">Pro</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-gray-700">Member Limit</span>
                    <span className="text-sm text-gray-900">10</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-gray-700">Storage Limit</span>
                    <span className="text-sm text-gray-900">100GB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-gray-700">Next Billing Date</span>
                    <span className="text-sm text-gray-900">Feb 15, 2024</span>
                  </div>
                </div>
                <button className="btn btn-primary mt-4">Upgrade Plan</button>
              </div>
            </div>
          )}

          {activeTab === 'danger' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Danger Zone</h3>
              <div className="border border-red-200 bg-red-50 rounded-lg p-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    <span className="text-sm font-medium text-red-900">Delete Workspace</span>
                  </div>
                  <p className="text-sm text-red-600">
                    Deleting a workspace cannot be undone. All data will be permanently deleted.
                  </p>
                  <button
                    onClick={handleDeleteWorkspace}
                    className="btn btn-danger"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Workspace
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSaveSettings}
          disabled={isSaving}
          className="btn btn-primary"
        >
          {isSaving ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </>
          )}
        </button>
      </div>
    </div>
  );
}
