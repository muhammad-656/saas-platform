import { createBrowserRouter, RouterProvider, Outlet, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Layout from '../layouts/Layout';

// Lazy load components for better performance
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Login = lazy(() => import('../pages/auth/Login'));
const Register = lazy(() => import('../pages/auth/Register'));
const WorkspaceList = lazy(() => import('../pages/workspace/WorkspaceList'));
const WorkspaceDetail = lazy(() => import('../pages/workspace/WorkspaceDetail'));
const Members = lazy(() => import('../pages/workspace/Members'));
const Settings = lazy(() => import('../pages/workspace/Settings'));
const AppList = lazy(() => import('../pages/app/AppList'));
const AppDetail = lazy(() => import('../pages/app/AppDetail'));
const VersionTimeline = lazy(() => import('../pages/versioning/VersionTimeline'));
const Unauthorized = lazy(() => import('../pages/Unauthorized'));
const NotFound = lazy(() => import('../pages/NotFound'));

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="loading-spinner w-8 h-8"></div>
  </div>
);

// Router configuration
const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
    future: {
      v7_startTransition: true,
    },
  },
  {
    path: '/login',
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <Login />
      </Suspense>
    ),
  },
  {
    path: '/register',
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <Register />
      </Suspense>
    ),
  },
  {
    path: '/',
    element: (
      <Layout />
    ),
    children: [
      {
        path: 'dashboard',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Dashboard />
          </Suspense>
        ),
      },
      {
        path: 'workspaces',
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<LoadingSpinner />}>
                <WorkspaceList />
              </Suspense>
            ),
          },
          {
            path: ':workspaceId',
            element: (
              <Suspense fallback={<LoadingSpinner />}>
                <WorkspaceDetail />
              </Suspense>
            ),
          },
        ],
      },
      {
        path: 'workspace/:workspaceId',
        children: [
          {
            path: 'apps',
            element: (
              <Suspense fallback={<LoadingSpinner />}>
                <AppList />
              </Suspense>
            ),
          },
          {
            path: 'members',
            element: (
              <Suspense fallback={<LoadingSpinner />}>
                <Members />
              </Suspense>
            ),
          },
          {
            path: 'settings',
            element: (
              <Suspense fallback={<LoadingSpinner />}>
                <Settings />
              </Suspense>
            ),
          },
          {
            path: 'app/:appId',
            children: [
              {
                index: true,
                element: (
                  <Suspense fallback={<LoadingSpinner />}>
                    <AppDetail />
                  </Suspense>
                ),
              },
              {
                path: 'versions',
                element: (
                  <Suspense fallback={<LoadingSpinner />}>
                    <VersionTimeline />
                  </Suspense>
                ),
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: '/unauthorized',
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <Unauthorized />
      </Suspense>
    ),
  },
  {
    path: '*',
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <NotFound />
      </Suspense>
    ),
  },
]);

interface AppRouterProps {
  children?: React.ReactNode;
}

export function AppRouter({ children }: AppRouterProps) {
  return <RouterProvider router={router} />;
}

export default AppRouter;
