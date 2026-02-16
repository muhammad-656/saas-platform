import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { User, AuthState } from '../../types';
import AuthService from '../../services/auth';

interface AuthError {
  message: string;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
};

// Async thunks
export const loginUser = createAsyncThunk<
  { user: User; token: string },
  { email: string; password: string },
  { rejectValue: AuthError }
>('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const authService = new AuthService();
    const response = await authService.login(credentials);
    return { user: response.user, token: response.token };
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Login failed',
    });
  }
});

export const registerUser = createAsyncThunk<
  { user: User; token: string },
  { email: string; password: string; name: string },
  { rejectValue: AuthError }
>('auth/register', async (userData, { rejectWithValue }) => {
  try {
    const authService = new AuthService();
    const response = await authService.register(userData);
    return { user: response.user, token: response.token };
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Registration failed',
    });
  }
});

export const logoutUser = createAsyncThunk<void, void, { rejectValue: AuthError }>(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      const authService = new AuthService();
    await authService.logout();
    } catch (error: any) {
      return rejectWithValue({
        message: error.response?.data?.message || 'Logout failed',
      });
    }
  }
);

export const getCurrentUser = createAsyncThunk<
  User,
  void,
  { rejectValue: AuthError }
>('auth/getCurrentUser', async (_, { rejectWithValue }) => {
  try {
    const authService = new AuthService();
    const user = await authService.getCurrentUser();
    return user;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to get user',
    });
  }
});

export const updateProfile = createAsyncThunk<
  User,
  Partial<User>,
  { rejectValue: AuthError }
>('auth/updateProfile', async (userData, { rejectWithValue }) => {
  try {
    const authService = new AuthService();
    const updatedUser = await authService.updateProfile(userData);
    return updatedUser;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message || 'Failed to update profile',
    });
  }
});

// Slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      // Note: We would need to add error field to AuthState interface
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
      state.isAuthenticated = true;
    },
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state) => {
        state.isLoading = false;
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state) => {
        state.isLoading = false;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      })
      // Get current user
      .addCase(getCurrentUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(getCurrentUser.rejected, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
      })
      // Update profile
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const { clearError, setToken, clearAuth } = authSlice.actions;
export default authSlice.reducer;
