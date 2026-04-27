import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { WifiOff } from 'lucide-react';
import { User } from './types';

import LandingPage from './pages/LandingPage';
import ConsentPage from './pages/ConsentPage';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import AssessmentPage from './pages/AssessmentPage';
import ChatPage from './pages/ChatPage';
import SettingsPage from './pages/SettingsPage';
import GamesPage from './pages/GamesPage';
import ResearchPage from './pages/ResearchPage';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const savedUser = localStorage.getItem('lenapp_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      if (parsedUser.theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
    setLoading(false);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('lenapp_user', JSON.stringify(userData));
    if (userData.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('lenapp_user');
  };

  if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300">
        
        {/* Offline Banner */}
        {isOffline && (
          <div className="fixed top-0 left-0 right-0 z-50 bg-orange-500 text-white p-2 text-center text-xs font-bold shadow-md flex items-center justify-center gap-2">
            <WifiOff className="w-4 h-4" />
            No internet connection. Some features may be limited.
          </div>
        )}

        <Routes>
          <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LandingPage />} />
          <Route path="/consent" element={<ConsentPage onComplete={handleLogin} />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/research" element={<ResearchPage />} />
          
          <Route 
            path="/dashboard" 
            element={user ? <Dashboard user={user} onLogout={handleLogout} /> : <Navigate to="/" />} 
          />
          <Route 
            path="/assessments" 
            element={user ? <AssessmentPage user={user} /> : <Navigate to="/" />} 
          />
          <Route 
            path="/chat" 
            element={user ? <ChatPage user={user} /> : <Navigate to="/" />} 
          />
          <Route 
            path="/settings" 
            element={user ? <SettingsPage user={user} onUpdate={handleLogin} onLogout={handleLogout} /> : <Navigate to="/" />} 
          />
          <Route 
            path="/games" 
            element={user ? <GamesPage user={user} /> : <Navigate to="/" />} 
          />
        </Routes>
      </div>
    </Router>
  );
}
