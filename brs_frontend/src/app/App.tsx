import { useState, useEffect } from 'react';
import LoginPage from '@/app/components/LoginPage';
import UnauthorizedPage from '@/app/components/UnauthorizedPage';
import EmployeeDashboard from '@/app/components/EmployeeDashboard';
import ManagerDashboard from '@/app/components/ManagerDashboard';
import AdminDashboard from '@/app/components/AdminDashboard';
import { AppProvider } from '@/app/context/AppContext';
import { Toaster } from '@/app/components/ui/sonner';

export default function App() {
  return (
    <AppProvider>
      <MainApp />
      <Toaster />
    </AppProvider>
  );
}

function MainApp() {
  const [currentView, setCurrentView] = useState<'login' | 'unauthorized' | 'employee' | 'manager' | 'admin'>('login');
  const [user, setUser] = useState<any>(null);

  const handleLogin = (email: string, role: string) => {
    setUser({ email, role });
    setCurrentView(role as any);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('login');
  };

  return (
    <div className="size-full">
      {currentView === 'login' && <LoginPage onLogin={handleLogin} />}
      {currentView === 'unauthorized' && (
        <UnauthorizedPage onBack={() => setCurrentView('login')} />
      )}
      {currentView === 'employee' && <EmployeeDashboard user={user} onLogout={handleLogout} />}
      {currentView === 'manager' && <ManagerDashboard user={user} onLogout={handleLogout} />}
      {currentView === 'admin' && <AdminDashboard user={user} onLogout={handleLogout} />}
    </div>
  );
}