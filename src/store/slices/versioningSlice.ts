import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { AppVersion, VersioningState } from '../../types';
import AppService from '../../services/app';

interface VersioningError {
  message: string;
}

// Command interface for undo/redo functionality
export interface Command {
  execute(): void;
  undo(): void;
  description: string;
}

const initialState: VersioningState = {
  versions: [],
  currentVersion: null,
  past: [],
  present: null,
  future: [],
  isUndoAvailable: false,
  isRedoAvailable: false,
  isLoading: false,
};

// Async thunks
export const fetchVersions = createAsyncThunk<
  AppVersion[],
  string,
  { rejectValue: VersioningError }
>('versioning/fetchVersions', async (appId, { rejectWithValue }) => {
  try {
    const versions = await new AppService().getAppVersions(appId);
    return versions;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to fetch versions',
    });
  }
});

export const createVersion = createAsyncThunk<
  AppVersion,
  { appId: string; version: string; description?: string; config: Record<string, any>; parentVersionId?: string },
  { rejectValue: VersioningError }
>('versioning/createVersion', async (versionData, { rejectWithValue }) => {
  try {
    const version = await new AppService().createVersion(versionData.appId, versionData);
    return version;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to create version',
    });
  }
});

export const setCurrentVersion = createAsyncThunk<
  AppVersion,
  { appId: string; versionId: string },
  { rejectValue: VersioningError }
>('versioning/setCurrentVersion', async ({ appId, versionId }, { rejectWithValue }) => {
  try {
    const app = await new AppService().setCurrentVersion(appId, versionId);
    return app.versions.find(v => v.id === versionId) || null;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to set current version',
    });
  }
});

// Slice
const versioningSlice = createSlice({
  name: 'versioning',
  initialState,
  reducers: {
    setCurrentVersionLocal: (state, action: PayloadAction<AppVersion | null>) => {
      state.currentVersion = action.payload;
      state.present = action.payload;
    },
    undo: (state) => {
      if (state.past.length > 0) {
        const previous = state.past[state.past.length - 1];
        state.past = state.past.slice(0, -1);
        state.future = state.present ? [state.present, ...state.future] : state.future;
        state.present = previous;
        state.currentVersion = previous;
        state.isUndoAvailable = state.past.length > 0;
        state.isRedoAvailable = state.future.length > 0;
      }
    },
    redo: (state) => {
      if (state.future.length > 0) {
        const next = state.future[0];
        state.future = state.future.slice(1);
        state.past = state.present ? [...state.past, state.present] : state.past;
        state.present = next;
        state.currentVersion = next;
        state.isUndoAvailable = state.past.length > 0;
        state.isRedoAvailable = state.future.length > 0;
      }
    },
    addCommand: (state, action: PayloadAction<AppVersion>) => {
      // Add new version to the timeline
      if (state.present) {
        state.past = [...state.past, state.present];
      }
      state.present = action.payload;
      state.currentVersion = action.payload;
      state.future = []; // Clear future when adding new command
      state.isUndoAvailable = state.past.length > 0;
      state.isRedoAvailable = false;
    },
    resetVersioningState: (state) => {
      state.versions = [];
      state.currentVersion = null;
      state.past = [];
      state.present = null;
      state.future = [];
      state.isUndoAvailable = false;
      state.isRedoAvailable = false;
      state.isLoading = false;
    },
    workspaceChanged: (state) => {
      // Reset versioning state when workspace changes
      state.versions = [];
      state.currentVersion = null;
      state.past = [];
      state.present = null;
      state.future = [];
      state.isUndoAvailable = false;
      state.isRedoAvailable = false;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch versions
      .addCase(fetchVersions.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchVersions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.versions = action.payload;
        const currentVersion = action.payload.find(v => v.isCurrent);
        if (currentVersion) {
          state.currentVersion = currentVersion;
          state.present = currentVersion;
        }
      })
      .addCase(fetchVersions.rejected, (state) => {
        state.isLoading = false;
      })
      // Create version
      .addCase(createVersion.fulfilled, (state, action) => {
        state.versions.push(action.payload);
        versioningSlice.caseReducers.addCommand(state, action);
      })
      // Set current version
      .addCase(setCurrentVersion.fulfilled, (state, action) => {
        if (action.payload) {
          state.currentVersion = action.payload;
          state.present = action.payload;
        }
      });
  },
});

export const {
  setCurrentVersionLocal,
  undo,
  redo,
  addCommand,
  resetVersioningState,
  workspaceChanged,
} = versioningSlice.actions;

export default versioningSlice.reducer;
