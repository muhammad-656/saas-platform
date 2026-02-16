import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { App, AppState } from '../../types';
import AppService from '../../services/app';

interface AppError {
  message: string;
}

const initialState: AppState = {
  currentApp: null,
  apps: [],
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchApps = createAsyncThunk<
  App[],
  string,
  { rejectValue: AppError }
>('app/fetchApps', async (workspaceId, { rejectWithValue }) => {
  try {
    const apps = await new AppService().getApps(workspaceId);
    return apps;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to fetch apps',
    });
  }
});

export const fetchApp = createAsyncThunk<
  App,
  string,
  { rejectValue: AppError }
>('app/fetchApp', async (appId, { rejectWithValue }) => {
  try {
    const app = await new AppService().getApp(appId);
    return app;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to fetch app',
    });
  }
});

export const createApp = createAsyncThunk<
  App,
  { name: string; description?: string; slug: string; workspaceId: string; config?: Record<string, any> },
  { rejectValue: AppError }
>('app/createApp', async (appData, { rejectWithValue }) => {
  try {
    const app = await new AppService().createApp(appData);
    return app;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to create app',
    });
  }
});

export const updateApp = createAsyncThunk<
  App,
  { appId: string; data: Partial<App> },
  { rejectValue: AppError }
>('app/updateApp', async ({ appId, data }, { rejectWithValue }) => {
  try {
    const app = await new AppService().updateApp(appId, data);
    return app;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to update app',
    });
  }
});

export const deleteApp = createAsyncThunk<
  string,
  string,
  { rejectValue: AppError }
>('app/deleteApp', async (appId, { rejectWithValue }) => {
  try {
    await new AppService().deleteApp(appId);
    return appId;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to delete app',
    });
  }
});

// Slice
const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setCurrentApp: (state, action: PayloadAction<App | null>) => {
      state.currentApp = action.payload;
    },
    clearAppError: (state) => {
      state.error = null;
    },
    resetAppState: (state) => {
      state.currentApp = null;
      state.apps = [];
      state.isLoading = false;
      state.error = null;
    },
    workspaceChanged: (state) => {
      // Reset app state when workspace changes
      state.currentApp = null;
      state.apps = [];
      state.isLoading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch apps
      .addCase(fetchApps.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchApps.fulfilled, (state, action) => {
        state.isLoading = false;
        state.apps = action.payload;
      })
      .addCase(fetchApps.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || 'Failed to fetch apps';
      })
      // Fetch single app
      .addCase(fetchApp.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchApp.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentApp = action.payload;
      })
      .addCase(fetchApp.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || 'Failed to fetch app';
      })
      // Create app
      .addCase(createApp.fulfilled, (state, action) => {
        state.apps.push(action.payload);
        if (!state.currentApp) {
          state.currentApp = action.payload;
        }
      })
      // Update app
      .addCase(updateApp.fulfilled, (state, action) => {
        const index = state.apps.findIndex((a) => a.id === action.payload.id);
        if (index !== -1) {
          state.apps[index] = action.payload;
        }
        if (state.currentApp?.id === action.payload.id) {
          state.currentApp = action.payload;
        }
      })
      // Delete app
      .addCase(deleteApp.fulfilled, (state, action) => {
        state.apps = state.apps.filter((a) => a.id !== action.payload);
        if (state.currentApp?.id === action.payload) {
          state.currentApp = null;
        }
      });
  },
});

export const {
  setCurrentApp,
  clearAppError,
  resetAppState,
  workspaceChanged,
} = appSlice.actions;

export default appSlice.reducer;
