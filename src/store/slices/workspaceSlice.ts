import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { Workspace, WorkspaceState } from '../../types';
import WorkspaceService from '../../services/workspace';

interface WorkspaceError {
  message: string;
}

const initialState: WorkspaceState = {
  currentWorkspace: null,
  workspaces: [],
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchWorkspaces = createAsyncThunk<
  Workspace[],
  void,
  { rejectValue: WorkspaceError }
>('workspace/fetchWorkspaces', async (_, { rejectWithValue }) => {
  try {
    const workspaces = await new WorkspaceService().getWorkspaces();
    return workspaces;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to fetch workspaces',
    });
  }
});

export const fetchWorkspace = createAsyncThunk<
  Workspace,
  string,
  { rejectValue: WorkspaceError }
>('workspace/fetchWorkspace', async (workspaceId, { rejectWithValue }) => {
  try {
    const workspace = await new WorkspaceService().getWorkspace(workspaceId);
    return workspace;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to fetch workspace',
    });
  }
});

export const createWorkspace = createAsyncThunk<
  Workspace,
  { name: string; description?: string; slug: string },
  { rejectValue: WorkspaceError }
>('workspace/createWorkspace', async (workspaceData, { rejectWithValue }) => {
  try {
    const workspace = await new WorkspaceService().createWorkspace(workspaceData);
    return workspace;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to create workspace',
    });
  }
});

export const updateWorkspace = createAsyncThunk<
  Workspace,
  { workspaceId: string; data: Partial<Workspace> },
  { rejectValue: WorkspaceError }
>('workspace/updateWorkspace', async ({ workspaceId, data }, { rejectWithValue }) => {
  try {
    const workspace = await new WorkspaceService().updateWorkspace(workspaceId, data);
    return workspace;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to update workspace',
    });
  }
});

export const deleteWorkspace = createAsyncThunk<
  string,
  string,
  { rejectValue: WorkspaceError }
>('workspace/deleteWorkspace', async (workspaceId, { rejectWithValue }) => {
  try {
    await new WorkspaceService().deleteWorkspace(workspaceId);
    return workspaceId;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to delete workspace',
    });
  }
});

// Slice
const workspaceSlice = createSlice({
  name: 'workspace',
  initialState,
  reducers: {
    setCurrentWorkspace: (state, action: PayloadAction<Workspace | null>) => {
      state.currentWorkspace = action.payload;
      // Clear workspace-scoped state when switching workspaces
      if (action.payload?.id !== state.currentWorkspace?.id) {
        // This will be handled by the app and versioning slices
        // through a workspace change action
      }
    },
    clearWorkspaceError: (state) => {
      state.error = null;
    },
    resetWorkspaceState: (state) => {
      state.currentWorkspace = null;
      state.workspaces = [];
      state.isLoading = false;
      state.error = null;
    },
    workspaceChanged: (state) => {
      // Action to notify other slices that workspace has changed
      // They should listen to this and reset their state
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch workspaces
      .addCase(fetchWorkspaces.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchWorkspaces.fulfilled, (state, action) => {
        state.isLoading = false;
        state.workspaces = action.payload;
      })
      .addCase(fetchWorkspaces.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || 'Failed to fetch workspaces';
      })
      // Fetch single workspace
      .addCase(fetchWorkspace.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchWorkspace.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentWorkspace = action.payload;
      })
      .addCase(fetchWorkspace.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || 'Failed to fetch workspace';
      })
      // Create workspace
      .addCase(createWorkspace.fulfilled, (state, action) => {
        state.workspaces.push(action.payload);
        if (!state.currentWorkspace) {
          state.currentWorkspace = action.payload;
        }
      })
      // Update workspace
      .addCase(updateWorkspace.fulfilled, (state, action) => {
        const index = state.workspaces.findIndex((w) => w.id === action.payload.id);
        if (index !== -1) {
          state.workspaces[index] = action.payload;
        }
        if (state.currentWorkspace?.id === action.payload.id) {
          state.currentWorkspace = action.payload;
        }
      })
      // Delete workspace
      .addCase(deleteWorkspace.fulfilled, (state, action) => {
        state.workspaces = state.workspaces.filter((w) => w.id !== action.payload);
        if (state.currentWorkspace?.id === action.payload) {
          state.currentWorkspace = null;
        }
      });
  },
});

export const {
  setCurrentWorkspace,
  clearWorkspaceError,
  resetWorkspaceState,
  workspaceChanged,
} = workspaceSlice.actions;

export default workspaceSlice.reducer;
