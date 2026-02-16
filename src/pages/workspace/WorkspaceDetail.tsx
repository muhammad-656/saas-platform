import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { fetchWorkspace, setCurrentWorkspace } from '../../store/slices/workspaceSlice';
import { fetchApps, resetAppState } from '../../store/slices/appSlice';
import { resetVersioningState } from '../../store/slices/versioningSlice';
import type { RootState } from '../../store';
import { Plus, Layers, Users, Settings, Activity } from 'lucide-react';

export default function WorkspaceDetail() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentWorkspace, isLoading } = useSelector((state: RootState) => state.workspace);
  const { apps } = useSelector((state: RootState) => state.app);

  useEffect(() => {
    if (workspaceId) {
      dispatch(fetchWorkspace(workspaceId));
      dispatch(fetchApps(workspaceId));
      dispatch(setCurrentWorkspace(null));
      dispatch(resetAppState());
      dispatch(resetVersioningState());
    }
  }, [workspaceId, dispatch]);

  useEffect(() => {
    if (currentWorkspace) {
      dispatch(setCurrentWorkspace(currentWorkspace));
    }
  }, [currentWorkspace, dispatch]);

  const handleCreateApp = () => {
    navigate(`/workspace/${workspaceId}/apps/new`);
  };

  const stats = [
    {
      name: 'Apps',
      value: apps.length,
      icon: Layers,
      color: 'bg-blue-500',
    },
    {
      name: 'Members',
      value: currentWorkspace?.members?.length || 0,
      icon: Users,
      color: 'bg-green-500',
    },
    {
      name: 'Activity',
      value: '24',
      icon: Activity,
      color: 'bg-purple-500',
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="loading-spinner w-8 h-8"></div>
      </div>
    );
  }

  if (!currentWorkspace) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Workspace not found</h2>
        <p className="text-gray-600">The workspace you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{currentWorkspace.name}</h1>
          <p className="text-gray-600">{currentWorkspace.description}</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => navigate(`/workspace/${workspaceId}/members`)}
            className="btn btn-outline"
          >
            <Users className="h-4 w-4 mr-2" />
            Manage Members
          </button>
          <button
            onClick={() => navigate(`/workspace/${workspaceId}/settings`)}
            className="btn btn-outline"
          >
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </button>
          <button
            onClick={handleCreateApp}
            className="btn btn-primary"
          >
            <Plus className="h-4 w-4 mr-2" />
            New App
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card p-6">
            <div className="flex items-center">
              <div className={`${stat.color} p-3 rounded-lg text-white`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Apps */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Recent Apps</h2>
          <button
            onClick={() => navigate(`/workspace/${workspaceId}/apps`)}
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            View all
          </button>
        </div>
        
        {apps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {apps.slice(0, 6).map((app) => (
              <div
                key={app.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate(`/workspace/${workspaceId}/app/${app.id}`)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Layers className="h-5 w-5 text-blue-600" />
                  </div>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {app.slug}
                  </span>
                </div>
                <h3 className="font-medium text-gray-900 mb-1">{app.name}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{app.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Layers className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No apps yet in this workspace</p>
            <button onClick={handleCreateApp} className="btn btn-primary">
              <Plus className="h-4 w-4 mr-2" />
              Create your first app
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
