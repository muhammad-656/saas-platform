import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { fetchApp, updateApp, setCurrentApp } from '../../store/slices/appSlice';
import { fetchVersions, createVersion, setCurrentVersionLocal } from '../../store/slices/versioningSlice';
import type { RootState } from '../../store';
import { Save, Settings, History, Undo, Redo, Play } from 'lucide-react';

export default function AppDetail() {
  const { workspaceId, appId } = useParams<{ workspaceId: string; appId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentApp, isLoading } = useSelector((state: RootState) => state.app);
  const { currentVersion, isUndoAvailable, isRedoAvailable } = useSelector((state: RootState) => state.versioning);
  const [config, setConfig] = useState<Record<string, any>>({});
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  useEffect(() => {
    if (appId) {
      dispatch(fetchApp(appId));
      dispatch(fetchVersions(appId));
    }
  }, [appId, dispatch]);

  useEffect(() => {
    if (currentApp) {
      dispatch(setCurrentApp(currentApp));
      setConfig(currentApp.config || {});
    }
  }, [currentApp, dispatch]);

  const handleSave = async () => {
    if (!currentApp) return;
    
    try {
      const result = await dispatch(updateApp({
        appId: currentApp.id,
        data: { config }
      }));
      
      if (updateApp.fulfilled.match(result)) {
        setHasUnsavedChanges(false);
        // Create a new version
        await dispatch(createVersion({
          appId: currentApp.id,
          version: `v${Date.now()}`,
          description: 'Auto-saved configuration',
          config,
          parentVersionId: currentVersion?.id
        }));
      }
    } catch (error) {
      console.error('Failed to save app:', error);
    }
  };

  const handleUndo = () => {
    dispatch({ type: 'versioning/undo' });
  };

  const handleRedo = () => {
    dispatch({ type: 'versioning/redo' });
  };

  const handleConfigChange = (newConfig: Record<string, any>) => {
    setConfig(newConfig);
    setHasUnsavedChanges(true);
  };

  const handleRunApp = () => {
    // Implementation for running/testing the app
    console.log('Running app with config:', config);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="loading-spinner w-8 h-8"></div>
      </div>
    );
  }

  if (!currentApp) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">App not found</h2>
        <p className="text-gray-600">The app you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{currentApp.name}</h1>
          <p className="text-gray-600">{currentApp.description}</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => navigate(`/workspace/${workspaceId}/app/${appId}/versions`)}
            className="btn btn-outline"
          >
            <History className="h-4 w-4 mr-2" />
            Version History
          </button>
          <button
            onClick={() => navigate(`/workspace/${workspaceId}/app/${appId}/settings`)}
            className="btn btn-outline"
          >
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </button>
          <button
            onClick={handleRunApp}
            className="btn btn-secondary"
          >
            <Play className="h-4 w-4 mr-2" />
            Run
          </button>
          <button
            onClick={handleSave}
            disabled={!hasUnsavedChanges}
            className="btn btn-primary disabled:opacity-50"
          >
            <Save className="h-4 w-4 mr-2" />
            {hasUnsavedChanges ? 'Save' : 'Saved'}
          </button>
        </div>
      </div>

      {/* Version Controls */}
      <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleUndo}
            disabled={!isUndoAvailable}
            className="btn btn-outline btn-sm disabled:opacity-50"
          >
            <Undo className="h-4 w-4" />
          </button>
          <button
            onClick={handleRedo}
            disabled={!isRedoAvailable}
            className="btn btn-outline btn-sm disabled:opacity-50"
          >
            <Redo className="h-4 w-4" />
          </button>
        </div>
        <div className="text-sm text-gray-600">
          Current Version: {currentVersion?.version || 'No version selected'}
        </div>
        {hasUnsavedChanges && (
          <div className="text-sm text-orange-600 font-medium">
            Unsaved changes
          </div>
        )}
      </div>

      {/* Configuration Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* JSON Editor */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Configuration</h2>
          <div className="space-y-4">
            <textarea
              className="w-full h-96 p-4 border border-gray-300 rounded-md font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={JSON.stringify(config, null, 2)}
              onChange={(e) => {
                try {
                  const newConfig = JSON.parse(e.target.value);
                  handleConfigChange(newConfig);
                } catch (error) {
                  // Invalid JSON, don't update state
                }
              }}
              placeholder="Enter JSON configuration..."
            />
            <div className="text-sm text-gray-500">
              Edit your app configuration in JSON format
            </div>
          </div>
        </div>

        {/* Visual Editor / Preview */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Preview</h2>
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-md min-h-[384px]">
              <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                {JSON.stringify(config, null, 2)}
              </pre>
            </div>
            <div className="text-sm text-gray-500">
              Preview of your current configuration
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => {
              const newConfig = { ...config, timestamp: new Date().toISOString() };
              handleConfigChange(newConfig);
            }}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left"
          >
            <h3 className="font-medium text-gray-900">Add Timestamp</h3>
            <p className="text-sm text-gray-600">Add current timestamp to config</p>
          </button>
          <button
            onClick={() => {
              const newConfig = { ...config, version: '1.0.0' };
              handleConfigChange(newConfig);
            }}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left"
          >
            <h3 className="font-medium text-gray-900">Set Version</h3>
            <p className="text-sm text-gray-600">Add version field to config</p>
          </button>
          <button
            onClick={() => {
              setConfig({});
              setHasUnsavedChanges(true);
            }}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left"
          >
            <h3 className="font-medium text-gray-900">Clear Config</h3>
            <p className="text-sm text-gray-600">Reset configuration to empty</p>
          </button>
        </div>
      </div>
    </div>
  );
}
