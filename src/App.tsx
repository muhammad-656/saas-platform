import { useEffect } from 'react';
import { AppRouter } from './router';
import ApiService from './services/api';

function App() {
  useEffect(() => {
    // Initialize API service
    const apiService = ApiService.getInstance({
      baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
      timeout: 10000,
    });

    // Check for existing token and get current user
    const token = apiService.getAuthToken();
    if (token) {
      // We'll handle this in the ReduxProvider or a separate component
      console.log('Token found, will get current user');
    }
  }, []);

  return <AppRouter />;
}

export default App;
