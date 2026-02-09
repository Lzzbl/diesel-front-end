import { AuthProvider, useAuth } from './presentation/contexts/AuthContext';
import LoginPage from './presentation/pages/LoginPage.page';
import DashboardPage from './presentation/pages/Dashboard.page';
import LoadingScreen from './presentation/components/LoadingScreen.component';

function AppContent() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return isAuthenticated ? <DashboardPage /> : <LoginPage />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;