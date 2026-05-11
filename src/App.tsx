/**
 * App Component
 * Root application component. Handles theme initialization and renders the dashboard.
 * Applies dark mode class to document based on theme state.
 */

import { useEffect } from 'react';
import { DashboardPage } from './pages/DashboardPage';
import { useDashboardStore } from './stores/dashboardStore';

function App() {
  const { theme } = useDashboardStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return <DashboardPage />;
}

export default App;