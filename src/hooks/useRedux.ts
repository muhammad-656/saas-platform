import { useSelector } from 'react-redux';
import type { RootState } from '../store';

export function useAuth() {
  return useSelector((state: RootState) => state.auth);
}

export function useWorkspace() {
  return useSelector((state: RootState) => state.workspace);
}

export function useApp() {
  return useSelector((state: RootState) => state.app);
}

export function useVersioning() {
  return useSelector((state: RootState) => state.versioning);
}

export function useCurrentWorkspace() {
  return useSelector((state: RootState) => state.workspace.currentWorkspace);
}

export function useCurrentApp() {
  return useSelector((state: RootState) => state.app.currentApp);
}

export function useCurrentVersion() {
  return useSelector((state: RootState) => state.versioning.currentVersion);
}
